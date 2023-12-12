import { Combobox, Dialog } from "@headlessui/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { LINK, LINKMIX, TAG, TOPIC } from "../../utils/constants";
import { useApiQuery, useDebounce } from "../../utils/renderUtils";

import CommandResults from "./CommandResults";
import { searchIndex } from "../../utils/searchUtils";
import { FuzzyMultiSearchResult } from "../../utils/types/apiTypes";
import { CommandResultItem } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";

export default function CommandPallete({
  openCommandPallette,
  setOpenCommandPallette,
}) {
  const router = useRouter();

  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<FuzzyMultiSearchResult>({});

  const { data, refetch, remove } = useApiQuery<FuzzyMultiSearchResult>(
    "command_search",
    `/search/commandbar?query=${debouncedQuery}`,
    {
      options: {
        enabled: !!debouncedQuery,
        refetchOnMount: "always",
      },
    }
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpenCommandPallette(true);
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
      async function getSearchResults() {
        const searchResults = await searchIndex(debouncedQuery);
        setResults(searchResults);
      }

      if (debouncedQuery) {
        getSearchResults();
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
        onChange={(item: CommandResultItem) => {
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

          if (item.itemType === "STREAM") {
            setOpenCommandPallette(false);
            router.push(`/streams/${encodeURIComponent(item.id)}`);
          }

          if (item.itemType === LINKMIX) {
            setOpenCommandPallette(false);
            router.push(`/linkMixes/${encodeURIComponent(item.id)}`);
          }

          if (item.itemType === LINK) {
            const link = item as Link;
            window.open(link.url, "_blank", "noreferrer");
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
        {results && <CommandResults commandResults={results} />}
      </Combobox>
    </Dialog>
  );
}
