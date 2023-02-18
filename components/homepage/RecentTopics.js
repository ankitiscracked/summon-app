import * as Accordion from "@radix-ui/react-accordion";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import ItemDropdownMenu from "../common/ItemDropdownMenu";

export default function RecentTopics({ topics, heading }) {
  const expandedView = useContext(ExpandedViewContext);
  function toggleLinkChecked(linkId) {
    alert(linkId);
    // if (checkedLinkIds.includes(linkId)) {
    //   setCheckedLinkIds(checkedLinkIds.filter((id) => id != linkId));
    // } else {
    //   setCheckedLinkIds([...checkedLinkIds, linkId]);
    // }
  }
  return (
    <>
      {topics.data ? (
        <div className="space-y-2p-2 mb-24 flex flex-col">
          <p className="text-md font-semibold">{heading}</p>
          <Accordion.Root
            type="single"
            defaultValue="item-0"
            collapsible
            className="space-y-4"
          >
            {topics.data.map((topic, index) => (
              <Accordion.Item value={`item-${index}`} key={topic.id}>
                <Accordion.Trigger className="border bg-slate-200 p-1 text-sm font-semibold text-gray-900">
                  {topic.title}
                </Accordion.Trigger>
                <Accordion.Content className="mt-2 flex flex-col space-y-2 divide-y">
                  {topic.links.map((link) => (
                    <div className="flex items-center space-x-4" key={link.id}>
                      <div className="flex items-center">
                        <Checkbox.Root
                          onCheckedChange={() => toggleLinkChecked(link.id)}
                          className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
                        >
                          <Checkbox.Indicator>
                            <CheckIcon />
                          </Checkbox.Indicator>
                        </Checkbox.Root>
                      </div>
                      <div className="py-2">
                        <p className="text-sm font-normal text-gray-800">
                          {link.title}
                        </p>
                        {expandedView && (
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            className="font-mono text-xs text-gray-600"
                          >
                            {link.url}
                          </a>
                        )}
                      </div>
                      <div className="flex items-center"></div>
                    </div>
                  ))}
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <p>{topics.error.message}</p>
        </div>
      )}
    </>
  );
}
