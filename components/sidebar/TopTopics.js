import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ChevronDownIcon,
  TargetIcon,
} from "@radix-ui/react-icons";
import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";

export default function TopTopics() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "topTopics",
    async () => {
      const response = await axios.get(`${url}/topics/top`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    { enabled: !!user }
  );

  return (
    <>
      {data && (
        <Accordion.Root type="single" collapsible defaultValue="item-1">
          <Accordion.Item value="item-1">
            <Accordion.Trigger className="group w-full">
              <div className="flex items-center justify-between rounded-sm px-2 py-1 hover:bg-slate-200">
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
              <div className="ml-6 mt-2 flex flex-col space-y-2">
                {data.map((topic, index) => (
                  <div
                    className="rounded-sm px-2 py-1 hover:bg-slate-200"
                    key={index}
                  >
                    <Link
                      href={`/search?filter=${encodeURIComponent(
                        JSON.stringify({
                          type: "Topic",
                          value: { title: `${topic}` },
                        })
                      )}`}
                      className="rounded-md bg-blue-200 px-2 py-0.5 text-sm"
                    >
                      {topic}
                    </Link>
                  </div>
                ))}
              </div>
              <Link href="/topics">
                <div className="space-inset-x-4 mt-2 flex items-center rounded-sm px-2 py-1 hover:bg-slate-200">
                  <p className="pl-6">All topics</p>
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
