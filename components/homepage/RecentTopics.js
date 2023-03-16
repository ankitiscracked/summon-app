import { LinkIcon } from "@heroicons/react/24/solid";
import * as Accordion from "@radix-ui/react-accordion";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, ChevronDownIcon, TargetIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import LinkItem from "../links/LinkItem";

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
      <div className="mb-24 flex flex-col">
        <p className="text-md font-semibold">{heading}</p>
        {topics.data && topics.data.length > 0 ? (
          <Accordion.Root
            type="single"
            defaultValue="item-0"
            collapsible
            className="mt-6"
          >
            <div className="divide-y">
              {topics.data.map((topic, index) => (
                <Accordion.Item
                  value={`item-${index}`}
                  key={index}
                  className="group"
                >
                  <Accordion.Trigger
                    className="flex w-full items-center rounded-t-md py-3 px-2 text-sm
                  font-semibold text-gray-900 data-[state=open]:bg-gray-50"
                  >
                    <div className="flex flex-1 items-center justify-start space-x-4">
                      <TargetIcon />
                      <p>{topic.title}</p>
                    </div>
                    <ChevronDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
                  </Accordion.Trigger>

                  <Accordion.Content
                    className="mb-2 flex flex-col divide-y rounded-md bg-gray-50
                    px-3 group-data-[state=open]:bg-gray-50"
                  >
                    <div className="mb-2 flex flex-col divide-y rounded-md bg-white px-2">
                      {topic.links.map((link, index) => (
                        <LinkItem
                          link={link}
                          expandedView={expandedView}
                          itemPadding={2}
                          key={index}
                        />
                      ))}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </div>
          </Accordion.Root>
        ) : (
          <ErrorOrEmpty items={topics} itemName="Topics" />
        )}
      </div>
    </>
  );
}
