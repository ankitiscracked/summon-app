import { Combobox, Dialog } from "@headlessui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import {
  getMockLinks,
  getMockProjects,
  getMockSessions,
} from "../data/mockData";
import CommandPalleteLinkInfo from "./CommandPalleteLinkInfo";
import CommandPalleteResults from "./CommandPalleteResults";
import CommandPalleteSessionInfo from "./CommandPalleteSessionInfo";

export default function CommandPallete() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedRes, setSelectedRes] = useState();
  let timeout = null;

  const { data, refetch } = useQuery(
    "fuzzy_search",
    async () => {
      const res = await axios.post("http://localhost:3001/fuzzy_search", {
        query: query,
      });
      return res;
    },
    {
      refetchOnWindowFocus: false,
      enabled: !!query,
    }
  );

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "v" && (event.metaKey || event.ctrlKey)) {
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function executeCommandSearch(query, regexMapping) {}

  function getRegexMapping(query) {
    const regexMappings = [
      {
        regex:
          "^(links/sessions/projects/collections)\\s(?:from last)\\s(day/week/month/year)",
        context: [
          {
            index: 0,
            identifier: "subject",
          },
          {
            index: 1,
            identifier: "filter",
            type: "date_range",
          },
        ],
      },
      {
        regex: "^(top|recent)?\\s(?:links in)\\s([a-z]{3,})",
        context: [
          {
            index: 0,
            identifier: "filter",
            type: "pseudo",
          },
          {
            index: 1,
            identifier: "keyword",
            class: "subject",
          },
        ],
      },
      {
        regex:
          "^(?:links containing)([a-z]{2,})\\s(?:in)\\s([a-z]{1,})\\s(?:from last)\\s([0-9]{1,3})\\s(days|weeks|months|years))",
        context: [
          {
            index: 0,
            identifier: "search_term",
          },
          {
            index: 1,
            identifier: "keyword",
            class: "subject",
          },
          {
            index: 2,
            identifier: "filter",
            type: "date_range",
          },
        ],
      },
    ];
    const mapping = regexMappings.find((regex) =>
      new RegExp(regex.regex, "i").test(query)
    );
    return mapping;
  }

  function executeMockSearch(queryString) {
    const topLinks = getMockLinks().top;
    const topSessions = getMockSessions().top;
    const topProjects = getMockProjects().top;

    const links = topLinks
      .filter(
        (link) =>
          link.title.toLowerCase().indexOf(queryString.toLowerCase()) != -1
      )
      .map((link) => ({ type: "LINK", data: link }));

    const sessions = topSessions
      .filter(
        (session) =>
          session.title.toLowerCase().indexOf(queryString.toLowerCase()) != -1
      )
      .map((session) => ({ type: "SESSION", data: session }));

    const projects = topProjects
      .filter(
        (project) =>
          project.title.toLowerCase().indexOf(queryString.toLowerCase()) != -1
      )
      .map((project) => ({ type: "PROJECT", data: project }));

    const res = [links, sessions, projects].flat();
    setSearchResults(res);
  }

  function handleOnKeyUp(event) {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
      // const regexMapping = getRegexMapping(query);
      // if (regexMapping) {
      //   executeCommandSearch(query, regexMapping);
      // } else {
      refetch();
      // executeFuzzySearch(query);
      // }
    }, 2000);
  }

  return (
    <Dialog
      open={isOpen}
      onClose={setIsOpen}
      className="fixed inset-0 overflow-y-auto p-4 pt-[10vh] font-sans subpixel-antialiased"
    >
      <Dialog.Overlay className="fixed inset-0 bg-gray-500/75" />
      <Combobox
        value={selectedRes}
        onChange={(res) => {
          setSelectedRes(res);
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
              className="h-12 w-full border-0 bg-transparent p-4 text-sm text-gray-800 placeholder-gray-400 focus:ring-0"
              placeholder="Search links..."
              onChange={(event) => setQuery(event.target.value)}
              onKeyUp={handleOnKeyUp}
            />
            <div className="flex flex-row">
              <CommandPalleteResults commandResults={data} />
              <div>
                {activeOption && activeOption.type === "LINK" && (
                  <CommandPalleteLinkInfo activeOption={activeOption} />
                )}
                {activeOption && activeOption.type === "SESSION" && (
                  <CommandPalleteSessionInfo activeOption={activeOption} />
                )}
                {activeOption && activeOption.type === "PROJECT" && (
                  <CommandPalleteProjectInfo activeOption={activeOption} />
                )}
              </div>
            </div>
          </>
        )}
      </Combobox>
    </Dialog>
  );
}
