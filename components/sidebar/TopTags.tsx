import { HashtagIcon } from "@heroicons/react/24/solid";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowRightIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import { Tag } from "../../utils/types/commonTypes";
import _ from "lodash";

export default function TopTags() {
  const { data } = useApiQuery<Array<Tag>>("topTags", "/tags/top");
  console.log(data);

  return (
    <>
      <Accordion.Root type="single" collapsible defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger className="group w-full">
            <div className="flex items-center justify-between rounded-sm px-2 py-1 hover:bg-orange-200">
              <div className="flex flex-1 items-center space-x-2">
                <HashtagIcon className="h-4 w-4" />
                <p className="">Tags</p>
              </div>
              <div>
                <ChevronDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
              </div>
            </div>
          </Accordion.Trigger>
          <Accordion.Content>
            <>
              {!_.isEmpty(data) ? (
                <div className="space-y ml-6 mt-2 flex flex-col">
                  {data.map((tag) => {
                    return (
                      <div
                        key={tag.id}
                        className="rounded-sm px-2 py-0.5 hover:bg-slate-200"
                      >
                        <Link
                          href={`/search?filter=${encodeURIComponent(
                            JSON.stringify({
                              type: "Tag",
                              value: { title: `${tag.title}` },
                            })
                          )}`}
                          className={`rounded-md px-2 py-0.5 text-xs font-semibold`}
                          style={{
                            backgroundColor: tag.bgColor,
                            color: tag.fgColor,
                          }}
                        >
                          {tag.title}
                        </Link>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex  flex-col items-center px-2 py-8">
                  <span className="block font-semibold text-gray-700">
                    No tags yet
                  </span>
                  <span className="mt-2 text-sm text-gray-500">
                    You can add tags while saving a link or a session
                  </span>
                </div>
              )}
            </>
            <Link href={`/tags`}>
              <div className="mt-2 flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-orange-200">
                <span>All tags</span>
                <ArrowRightIcon />
              </div>
            </Link>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </>
  );
}
