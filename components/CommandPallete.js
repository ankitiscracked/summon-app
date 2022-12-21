import { Combobox, Dialog, Disclosure } from "@headlessui/react";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  getMockLinks,
  getMockProjects,
  getMockSessions,
} from "../data/mockData";
import * as Accordion from "@radix-ui/react-accordion";

export default function CommandPallete() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [links, setLinks] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedRes, setSelectedRes] = useState();

  let timeout = null;

  // useEffect(() => {
  //   const getLinks = async () => {
  //     const res = await axios("http://localhost:3001/links");
  //     setLinks(res.data);
  //   };

  //   getLinks();
  // }, []);

  useEffect(() => {
    console.log("useEffect running on mounting...");
    const onKeyDown = (event) => {
      if (event.key === "v" && (event.metaKey || event.ctrlKey)) {
        setIsOpen(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      console.log("useEffecting running on unmounting...");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function executeCommandSearch(query, regexMapping) {}
  function executeFuzzySearch(query) {
    const getLinks = async () => {
      const res = await axios.post("http://localhost:3001/fuzzy_search", {
        query: query,
      });

      console.log("fuzzy search result: ", res.data);
      setLinks(res.data);
    };

    getLinks();
  }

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
      const query = event.target.value;
      // const regexMapping = getRegexMapping(query);
      // if (regexMapping) {
      //   executeCommandSearch(query, regexMapping);
      // } else {
      console.log("executing fuzzy search...");
      executeMockSearch(event.target.value);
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
              <div className="flex w-3/5 flex-col">
                <Combobox.Options
                  static
                  className="max-h-96 overflow-y-auto py-4 text-sm"
                >
                  {searchResults.map((res) => {
                    return (
                      <Combobox.Option value={res}>
                        {({ active }) => (
                          <div
                            className={`px-4 py-2 ${
                              active ? "bg-indigo-500" : "bg-white"
                            }`}
                          >
                            <div
                              className={`font-medium ${
                                active ? "text-white" : "text-gray-900"
                              }`}
                            >
                              {res.data.title}
                            </div>
                            <div
                              className={
                                active ? "text-indigo-200" : "text-gray-500"
                              }
                            >
                              {res.data.url}
                            </div>
                          </div>
                        )}
                      </Combobox.Option>
                    );
                  })}
                </Combobox.Options>
              </div>

              {activeOption && activeOption.type !== "LINK" && (
                <div className="max-h-96 w-2/5 overflow-y-auto">
                  <div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <p className="text-md font-bold text-gray-700">
                        Top links
                      </p>
                      <p className="text-xs text-slate-500">
                        {activeOption.data.linksCount} total links
                      </p>
                    </div>
                    {activeOption.data.frequentLinks.map((link) => (
                      <div className="px-4 py-1 hover:bg-gray-200">
                        <p className="text-sm font-semibold text-gray-900">
                          {link.title}
                        </p>
                        <a
                          href={link.url}
                          className="text-sm font-normal text-gray-500 hover:font-semibold hover:text-blue-600"
                        >
                          {link.url}
                        </a>
                      </div>
                    ))}
                    <div className="flex justify-center pt-2 pb-2">
                      <a className="text-xs underline">See all links</a>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <p className="text-md font-bold text-gray-700">
                        Recent Tab Groups
                      </p>
                      <p className="font-slate-500 text-xs">
                        {activeOption.data.tabGroupCount} links groups
                      </p>
                    </div>
                    {activeOption.data.recentTabGroups.map((tabGroup) => (
                      <div className="flex items-center justify-between px-4 py-1">
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold text-gray-700">
                            {tabGroup.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {tabGroup.linksCount} links
                          </p>
                          <p className="text-xs text-gray-500">
                            Last resumed: {tabGroup.lastResumedOn} days ago
                          </p>
                        </div>
                        <button className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md">
                          Resume
                        </button>
                      </div>
                    ))}
                    <div className="flex justify-center pt-2 pb-2">
                      <a className="text-xs underline">See all tab groups</a>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between px-4 py-2">
                      <p className="text-md font-bold text-gray-700">
                        Recent Link Bundles
                      </p>
                      <p className="font-slate-500 text-xs">
                        {activeOption.data.linkBundleCount} links bundles
                      </p>
                    </div>
                    {activeOption.data.recentLinkBundles.map((linkBundle) => (
                      <div className="flex items-center justify-between px-4 py-1">
                        <div className="flex flex-col">
                          <p className="text-sm font-semibold text-gray-700">
                            {linkBundle.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {linkBundle.linksCount} links
                          </p>
                          <p className="text-xs text-gray-500">
                            Last resumed: {linkBundle.lastResumedOn} days ago
                          </p>
                        </div>
                        <button className="rounded-md border px-2 py-1 text-center text-xs text-gray-600 shadow-md">
                          Resume
                        </button>
                      </div>
                    ))}
                    <div className="flex justify-center pt-2 pb-2">
                      <a className="text-xs underline">See all link bundles</a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </Combobox>
    </Dialog>
  );
}
