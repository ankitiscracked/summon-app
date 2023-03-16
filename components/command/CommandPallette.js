import { Combobox, Dialog } from "@headlessui/react";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import { LINK, TAG, TOPIC } from "../../utils/constants";
import { useDebounce } from "../../utils/hooks";
import { useAuth } from "../../utils/useAuth";
import CommandResults from "./CommandResults";

export default function CommandPallete({
  openCommandPallette,
  setOpenCommandPallette,
}) {
  const auth = useAuth();
  const router = useRouter();

  const [query, setQuery] = useState("");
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
      return result.data;
    },
    {
      enabled: !!debouncedQuery,
      refetchOnMount: "always",
    }
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpenCommandPallette(true);
        return false;
      }

      if (event.key == "ArrowRight" && activeOpt.itemType == "LINK") {
        window.open(activeOpt.url, "_blank", "noreferrer");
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
        refetch();
      }
    },
    [debouncedQuery] // Only call effect if debounced search term changes
  );

  return (
    <Dialog
      open={openCommandPallette}
      onClose={() => {
        setOpenCommandPallette(false);
        remove();
      }}
      className="fixed inset-0 mt-4 overflow-y-auto font-sans subpixel-antialiased"
    >
      <Dialog.Overlay className="fixed inset-0 bg-black opacity-60" />
      <Combobox
        onChange={(item) => {
          if (item.itemType === TOPIC) {
            setOpenCommandPallette(false);
            router.push(
              `/search?filter=${encodeURIComponent(
                JSON.stringify({
                  type: "Topic",
                  value: { title: `${item.title}` },
                })
              )}`
            );
          }

          if (item.itemType === TAG) {
            setOpenCommandPallette(false);
            router.push(
              `/search?filter=${encodeURIComponent(
                JSON.stringify({
                  type: "Tag",
                  value: { title: `${item.title}` },
                })
              )}`
            );
          }

          if (item.itemType === LINK) {
            window.open(item.url, "_blank", "noreferrer");
          }
        }}
        as="div"
        className="relative mx-auto max-w-3xl divide-y divide-gray-100 overflow-hidden rounded-md bg-white shadow-2xl ring-1 ring-black/5"
      >
        <Combobox.Input
          className="h-12 w-full border-0 bg-transparent p-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-0"
          placeholder="Search links, sessions, topics and tags"
          onChange={(event) => setQuery(event.target.value)}
        />
        {data && <CommandResults commandResults={data} />}
      </Combobox>
    </Dialog>
  );
}
