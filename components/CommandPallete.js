import { Combobox, Dialog } from "@headlessui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { useDebounce } from "../utils/hooks";
import { useAuth } from "../utils/useAuth";
import BottomActionBar from "./command/CommandBottomAction";
import CommandPalleteLinkInfo from "./CommandPalleteLinkInfo";
import CommandPalleteResults from "./CommandPalleteResults";
import CommandPalleteSessionInfo from "./CommandPalleteSessionInfo";

export default function CommandPallete() {
  const auth = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedItems, setSelectedItems] = useState();
  const debouncedQuery = useDebounce(query, 300);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

  const { data, refetch, remove } = useQuery(
    "command_search",
    async () => {
      const idToken = await auth.user.getIdToken(true);
      const result = await axios.post(
        `${url}/search/commandbar`,
        {
          query: debouncedQuery,
        },
        { headers: { idToken: idToken } }
      );
      return result.data.data;
    },
    {
      refetchOnWindowFocus: false,
      enabled: !!debouncedQuery,
      refetchOnMount: "always",
    }
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setIsOpen(true);
        return false;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(
    () => {
      if (debouncedQuery) {
        console.log("debounced query: ", debouncedQuery);
        refetch();
      }
    },
    [debouncedQuery] // Only call effect if debounced search term changes
  );

  console.log("data: ", data);

  return (
    <Dialog
      open={isOpen}
      onClose={() => {
        setIsOpen(false);
        remove();
      }}
      className="fixed inset-0 overflow-y-auto p-4 pt-[10vh] font-sans subpixel-antialiased"
    >
      <Dialog.Overlay className="fixed inset-0 bg-gray-500/75" />
      <Combobox
        multiple
        value={selectedItems}
        onChange={(res) => {
          setSelectedItems(res);
          //todo: open the link in a new tab
          // window.open(link.link, "_blank");
          if (res.type === "LINK") {
            window.open(res.data.url, "_blank");
          }
        }}
        as="div"
        className="relative mx-auto max-w-3xl divide-y divide-gray-100 overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-black/5"
      >
        {({ activeOption }) => (
          <>
            <Combobox.Input
              className="h-12 w-full border-0 bg-transparent p-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0"
              placeholder="Search links, sessions, topics and tags"
              onChange={(event) => setQuery(event.target.value)}
            />
            <div className="flex flex-row">
              <div className="w-3/5">
                <CommandPalleteResults commandResults={data} />
              </div>

              <div className="w-2/5">
                {/* {activeOption && activeOption.itemType === "LINK" && (
                  <CommandPalleteLinkInfo activeOption={activeOption} />
                )} */}

                {activeOption && activeOption.itemType === "SESSION" && (
                  <CommandPalleteSessionInfo activeOption={activeOption} />
                )}

                {activeOption && activeOption.itemType === "TOPIC" && (
                  <CommandPalleteProjectInfo activeOption={activeOption} />
                )}

                {activeOption && activeOption.itemType === "TAG" && (
                  <CommandPalleteProjectInfo activeOption={activeOption} />
                )}
              </div>
            </div>
            <BottomActionBar results={data} selected={selectedItems} />
          </>
        )}
      </Combobox>
    </Dialog>
  );
}
