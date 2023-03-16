import { HashtagIcon } from "@heroicons/react/24/solid";
import * as Accordion from "@radix-ui/react-accordion";
import { ArrowRightIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";

export default function TopTags() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "topTags",
    async () => {
      const response = await axios.get(`${url}/tags/top`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  return (
    <>
      <Accordion.Root type="single" collapsible defaultValue="item-1">
        <Accordion.Item value="item-1">
          <Accordion.Trigger className="group w-full">
            <div className="flex items-center justify-between rounded-sm px-2 py-1 hover:bg-slate-200">
              <div className="flex flex-1 items-center space-x-2">
                <HashtagIcon className="h-4 w-4" />
                <p>Tags</p>
              </div>
              <div>
                <ChevronDownIcon className="transition-transform group-data-[state=open]:rotate-180" />
              </div>
            </div>
          </Accordion.Trigger>
          <Accordion.Content>
            <div className="ml-6 mt-2 flex flex-col space-y-2">
              {data &&
                data.map((tag, index) => (
                  <div
                    key={index}
                    className="rounded-sm px-2 py-0.5 hover:bg-slate-200"
                  >
                    <Link
                      href={`/search?filter=${encodeURIComponent(
                        JSON.stringify({
                          type: "Tag",
                          value: { title: `${tag}` },
                        })
                      )}`}
                      className="rounded-md bg-blue-200 px-2 py-0.5 text-sm"
                    >
                      {tag}
                    </Link>
                  </div>
                ))}
            </div>
            <Link href={`/tags`}>
              <div className="mt-2 flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
                <p className="pl-6">All tags</p>
                <ArrowRightIcon />
              </div>
            </Link>
          </Accordion.Content>
        </Accordion.Item>
      </Accordion.Root>
    </>
  );
}
