import { HashtagIcon } from "@heroicons/react/24/solid";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { useContext, useState } from "react";

import LinkItem from "../links/LinkItem";
import SessionItem from "../sessions/SessionItem";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { TagItem } from "../../utils/types/commonTypes";
import { SelectItemsAction } from "../../utils/types/userActionTypes";
import { Session } from "../../utils/types/sessionTypes";
import { Link } from "../../utils/types/linkTypes";

export default function RecentTags({
  tags,
  setSelectedItems,
  isSelected,
}: {
  tags: TagItem[];
  setSelectedItems?: SelectItemsAction;
  isSelected: (item: Link | Session) => boolean;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <Accordion.Root className="mt-2" type="multiple">
      <div className="divide-y">
        {tags.map((tag, index) => (
          <Accordion.Item value={`item-${index}`} key={tag.id}>
            <Accordion.Trigger
              className="group flex w-full items-center rounded-t-md py-3 px-4 text-sm
                  font-semibold text-gray-900 data-[state=open]:bg-gray-50"
            >
              <div className="flex flex-1 items-center justify-start space-x-4">
                <HashtagIcon className="h-4 w-4" />
                <p>{tag.title}</p>
              </div>
              <ChevronDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
            </Accordion.Trigger>
            <Accordion.Content>
              {tag.links.length > 0 && (
                <div className="rounded-md bg-gray-50 py-2 px-3">
                  <p className="text-md font-semibold">Links</p>
                  <div className="mt-2 flex flex-col divide-y rounded-md bg-white p-2">
                    {tag.links.map((link) => (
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
                </div>
              )}
              {tag.sessions.length > 0 && (
                <div className="mt-4 rounded-md bg-gray-50 py-2 px-3">
                  <p className="text-md font-semibold">Sessions</p>
                  <div className="mt-2 flex flex-col divide-y rounded-md bg-white p-2">
                    {tag.sessions.map((session) => (
                      <SessionItem
                        session={session}
                        padding={2}
                        key={session.id}
                        setSelectedItems={setSelectedItems}
                        isSelected={isSelected}
                        viewType={userPreferences[HOMEPAGE_ITEM_VIEW]}
                      />
                    ))}
                  </div>
                </div>
              )}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </div>
    </Accordion.Root>
  );
}
