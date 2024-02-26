import _ from "lodash";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { queryKeys } from "../../utils/constants";
import {
  getItemsGroupedAndSortedByMonths,
  useInfiniteApiQuery,
} from "../../utils/renderUtils";
import { Link, PagedLinks } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";
import LinkActionsContextProvider from "../links/LinkActionsContextProvier";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

function EmptyState() {
  return (
    <div className="mt-32 flex flex-col items-start px-32 ">
      <span className="text-lg font-semibold text-amber-900">
        Here&#39;s how to get started with summoning{" "}
        <a
          className="underline"
          href="https://www.notion.so/How-to-summon-links-1b550a6b5c094edf8f8ea2e897762346?pvs=4"
          target="_blank"
          rel="noreferrer"
        >
          links
        </a>
      </span>

      <div className="mt-8 flex flex-col gap-8">
        <div>
          <span className="block w-max rounded-sm bg-orange-50 p-1 font-semibold text-amber-800">
            1. Use the{" "}
            <a
              href="https://chrome.google.com/webstore/detail/summon-web-extension/hipmnjjhemkdolbgomcokmliedadkocn"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              extension
            </a>
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While saving any link, search for any existing link mix from the
            select box or create a new one with the enter search query
          </span>
        </div>

        <div>
          <span className="rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            2. Use the telegram bot
          </span>
        </div>

        <div>
          <span className="rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            3. While selecting links, use the option to add them to a link mix
          </span>
        </div>
      </div>
    </div>
  );
}

export default function LinksTab() {
  const { currentUser: user } = useAuth();
  const [monthBasedLinks, setMonthBasedLinks] = useState<
    {
      month: string;
      items: Link[];
    }[]
  >();

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<PagedLinks>(
      queryKeys.HOMEPAGE_LINKS,
      "links/paged",
      !!user
    );

  useEffect(() => {
    if (data) {
      const links = data.pages.flatMap((page) => page.links);
      const monthBasedLinks = getItemsGroupedAndSortedByMonths(links);
      setMonthBasedLinks(monthBasedLinks);
    }
  }, [data]);

  if (isFetching && _.isEmpty(monthBasedLinks)) {
    return <LoadingMessage itemTitle="Link" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Link" />;
  }

  return (
    <LinkActionsContextProvider>
      {!_.isEmpty(monthBasedLinks) ? (
        <InfiniteScroll
          dataLength={data.pages.length || 0}
          next={fetchNextPage}
          hasMore={hasNextPage}
          loader={<h4>Loading...</h4>}
        >
          <div className="mt-4 flex flex-col space-y-8">
            {monthBasedLinks.map((group, index) => (
              <TimeGroupedLinks
                heading={group.month}
                links={group.items}
                key={index}
              />
            ))}
          </div>
        </InfiniteScroll>
      ) : (
        <EmptyState />
      )}
    </LinkActionsContextProvider>
  );
}
