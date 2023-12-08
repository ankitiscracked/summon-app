import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon, TargetIcon } from "@radix-ui/react-icons";
import { useContext, useState } from "react";

import LinkItem from "../links/LinkItem";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { TopicItem } from "../../utils/types/commonTypes";
import { SelectItemsAction } from "../../utils/types/userActionTypes";
import { Link } from "../../utils/types/linkTypes";

export default function RecentTopics({
  topics,
  setSelectedItems,
  isSelected,
}: {
  topics: TopicItem[];
  setSelectedItems?: SelectItemsAction;
  isSelected: (link: Link) => boolean;
}) {
  const userPreferences = useContext(UserPreferenceContext);
  const [editedLink, setEditedLink] = useState<Link>();
  return (
    <Accordion.Root type="multiple" className="mt-2">
      <div className="divide-y">
        {topics.map((topic, index) => (
          <Accordion.Item
            value={`item-${index}`}
            key={topic.id}
            className="group"
          >
            <Accordion.Trigger
              className="flex w-full items-center rounded-t-md py-3 px-4 text-sm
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
                    viewType={userPreferences[HOMEPAGE_ITEM_VIEW]}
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
