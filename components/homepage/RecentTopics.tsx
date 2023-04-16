import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon, TargetIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import {
  IsItemSelected,
  Link,
  SelectItemsAction,
  TopicItem,
} from "../../utils/types";
import LinkItem from "../links/LinkItem";

export default function RecentTopics({
  topics,
  setSelectedItems,
  isSelected,
}: {
  topics: TopicItem[];
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  return (
    <Accordion.Root
      type="single"
      defaultValue="item-0"
      collapsible
      className="mt-6"
    >
      <div className="divide-y">
        {topics.map((topic, index) => (
          <Accordion.Item
            value={`item-${index}`}
            key={topic.id}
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
                {topic.links.map((link) => (
                  <LinkItem
                    link={link}
                    padding={2}
                    key={link.id}
                    setSelectedItems={setSelectedItems}
                    isSelected={isSelected}
                    setEditedLink={setEditedLink}
                  />
                ))}
              </div>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </div>
    </Accordion.Root>
  );
}
