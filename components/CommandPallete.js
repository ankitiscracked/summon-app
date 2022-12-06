import { Combobox, Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";

export default function CommandPallete({ links }) {
  const [isOpen, setIsOpen] = useState(true);
  const [query, setQuery] = useState("");
  let timeout = null;

  useEffect(() => {
    console.log("useEffect running on mounting...");
    const onKeyDown = (event) => {
      if (event.key === "v" && (event.metaKey || event.ctrlKey)) {
        setIsOpen(!isOpen);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      console.log("useEffecting running on unmounting...");
      window.removeEventListener("keydown", onKeyDown);
    };
  });

  function executeCommandSearch(query, regexMapping) {}
  function executeFuzzySearch(query) {}

  function getRegexMapping(query) {
    const regexMappings = [
      {
        regex:
          "/^(links/sessions/projects/collections)\\s(?:from last)\\s(day/week/month/year)/gm",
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
        regex: "/^(top|recent)?\\s(?:links in)\\s([a-z]{3,})/gm",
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
          "/^(?:links containing)([a-z]{2,})\\s(?:in)\\s([a-z]{1,})\\s(?:from last)\\s([0-9]{1,3})\\s(days|weeks|months|years))/gm",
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
    const mapping = regexMappings.find((regex) => regex.test(query));
    return mapping;
  }

  function handleOnKeyUp(event) {
    clearTimeout(timeout);

    timeout = setTimeout(() => {
      const query = event.target.value;
      const regexMapping = getRegexMapping(query);
      if (regexMapping) {
        executeCommandSearch(query, regexMapping);
      } else {
        executeFuzzySearch(query);
      }
    }, 1000);
  }

  return (
    <Dialog
      open={isOpen}
      onClose={setIsOpen}
      className="fixed inset-0 overflow-y-auto p-4 pt-[10vh]"
    >
      <Dialog.Overlay className="fixed inset-0 bg-gray-500/75" />
      <Combobox
        onChange={(link) => {
          //todo: open the link in a new tab
          window.open(link.link, "_blank");
        }}
        as="div"
        className="bg-white max-w-xl mx-auto relative rounded-xl shadow-2xl ring-1 ring-black/5 divide-y divide-gray-100 overflow-hidden"
      >
        <div>
          <Combobox.Input
            className="w-full border-0 bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:ring-0 h-12 p-4"
            placeholder="Search links..."
            onChange={(event) => setQuery(event.target.value)}
            onKeyUp={handleOnKeyUp}
          />
        </div>
        <Combobox.Options
          static
          className="max-h-96 overflow-y-auto py-4 text-sm"
        >
          {links.map((link) => {
            return (
              <Combobox.Option value={link}>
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
                      {link.title}
                    </div>
                    <div
                      className={active ? "text-indigo-200" : "text-gray-500"}
                    >
                      {link.link}
                    </div>
                  </div>
                )}
              </Combobox.Option>
            );
          })}
        </Combobox.Options>
      </Combobox>
    </Dialog>
  );
}
