import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { queryKeys } from "../../utils/constants";
import {
  getItemsGroupedAndSortedByMonths,
  useInfiniteApiQuery,
} from "../../utils/renderUtils";
import { LinkOrSessionArray } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";
import { PagedSessions, Session } from "../../utils/types/sessionTypes";
import { useAuth } from "../../utils/useAuth";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import TimeGroupedSessions from "../sessions/TimeGroupedSessions";
import _ from "lodash";

function EmptyState() {
  return (
    <div className="mt-32 flex flex-col items-start px-32 ">
      <span className="text-lg font-semibold text-amber-900">
        Here&#39;s how to get started with summoning{" "}
        <a
          className="underline"
          href="https://www.notion.so/How-to-summon-sessions-51225fcfa6db410ebcd6382261fbdc9a?pvs=4"
          target="_blank"
          rel="noreferrer"
        >
          sessions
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

export default function SessionsTab() {
  const { currentUser: user } = useAuth();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const [monthBasedSessions, setMonthBasedSessions] = useState<
    {
      month: string;
      items: Session[];
    }[]
  >();

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<PagedSessions>(
      queryKeys.HOMEPAGE_SESSIONS,
      "sess/paged",
      !!user
    );

  useEffect(() => {
    if (data) {
      const sessions = data.pages.flatMap((page) => page.sessions);
      const monthBasedLinks =
        getItemsGroupedAndSortedByMonths<Session>(sessions);
      setMonthBasedSessions(monthBasedLinks);
    }
  }, [data]);

  if (isFetching) {
    return <LoadingMessage itemTitle="sessions" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="sessions" />;
  }

  return (
    <>
      {!_.isEmpty(monthBasedSessions) ? (
        <InfiniteScroll
          dataLength={data.pages.length || 0}
          next={fetchNextPage}
          hasMore={hasNextPage}
          loader={<h4>Loading...</h4>}
        >
          <div className="mt-4 flex flex-col space-y-8">
            {monthBasedSessions.map((group, index) => (
              <TimeGroupedSessions
                heading={group.month}
                sessions={group.items}
                setSelectedItems={setSelectedItems}
                isSelected={isSelected}
                key={index}
              />
            ))}
          </div>
        </InfiniteScroll>
      ) : (
        <EmptyState />
      )}
    </>
  );
}
