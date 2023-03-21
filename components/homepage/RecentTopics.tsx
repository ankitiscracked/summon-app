import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon, TargetIcon } from "@radix-ui/react-icons";
import { RecentTopicsData } from "../../utils/types";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import LinkItem from "../links/LinkItem";

export default function RecentTopics({
  topics,
  heading,
}: {
  topics: RecentTopicsData;
  heading: string;
}) {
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
                        <LinkItem link={link} padding={2} key={link.id} />
                      ))}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </div>
          </Accordion.Root>
        ) : (
          <ErrorOrEmpty errorMessage={topics.errorMessage} itemName="Topics" />
        )}
      </div>
    </>
  );
}
