import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  TargetIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import { Topic } from "../../utils/types/commonTypes";
import _ from "lodash";

export default function TopTopics() {
  const { data } = useApiQuery<Array<Topic>>("topTopics", "/topics/top");

  return (
    <>
      {data && (
        <Accordion.Root type="single" collapsible defaultValue="item-1">
          <Accordion.Item value="item-1">
            <Accordion.Trigger className="group w-full">
              <div className="flex items-center justify-between rounded-sm px-2 py-1 hover:bg-orange-200">
                <div className="flex flex-1 items-center space-x-2">
                  <TargetIcon className="h-4 w-4" />
                  <p>Topics</p>
                </div>
                <div>
                  <ChevronDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
                </div>
              </div>
            </Accordion.Trigger>
            <Accordion.Content>
              <>
                {!_.isEmpty(data) ? (
                  <div className="ml-6 mt-2 flex flex-col space-y-2">
                    {data.map((topic) => {
                      return (
                        <div
                          className="rounded-sm px-2 hover:bg-slate-200"
                          key={topic.id}
                        >
                          <Link
                            href={`/search?filter=${encodeURIComponent(
                              JSON.stringify({
                                type: "Topic",
                                value: { title: `${topic.title}` },
                              })
                            )}`}
                            className="rounded-md bg-blue-200 px-2 py-0.5 text-xs font-semibold"
                            style={{
                              backgroundColor: topic.bgColor,
                              color: topic.fgColor,
                            }}
                          >
                            {topic.title}
                          </Link>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex  flex-col items-center px-2 py-8">
                    <span className="block font-semibold text-gray-700">
                      No topics yet
                    </span>
                    <span className="mt-2 text-sm text-gray-500">
                      You can add a topic while saving a link
                    </span>
                  </div>
                )}
              </>
              <Link href="/topics">
                <div className="mt-2 flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-orange-200">
                  <span>All topics</span>
                  <ArrowRightIcon />
                </div>
              </Link>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
      )}
    </>
  );
}
