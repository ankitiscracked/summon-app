import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon, TargetIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import { HashtagIcon } from "@heroicons/react/24/solid";
import SessionItem from "../sessions/SessionItem";
import LinkItem from "../links/LinkItem";
import ErrorOrEmpty from "../common/ErrorOrEmpty";

export default function RecentTags({ tags, heading }) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <>
      {tags.data && tags.data.length > 0 ? (
        <div className="mb-24 flex flex-col">
          <p className="text-md font-semibold">{heading}</p>
          <Accordion.Root
            className="mt-6"
            type="single"
            defaultValue="item-0"
            collapsible
          >
            <div className="divide-y">
              {tags.data.map((tag, index) => (
                <Accordion.Item value={`item-${index}`} key={index}>
                  <Accordion.Trigger className="group flex w-full items-center py-3 text-sm font-semibold text-gray-900">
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
                              expandedView={expandedView}
                              itemPadding={2}
                              key={link.id}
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
                              itemPadding={2}
                              expandedView={expandedView}
                              key={session.id}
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
        </div>
      ) : (
        <ErrorOrEmpty items={tags} itemName="Tags" />
      )}
    </>
  );
}
