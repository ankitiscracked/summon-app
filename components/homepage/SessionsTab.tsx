import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { queryKeys } from "../../utils/constants";
import {
  getItemsGroupedAndSortedByMonths,
  useInfiniteApiQuery,
} from "../../utils/renderUtils";
import { LinkOrSessionArray } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";
import {
  HomepageSessionsResult,
  Session,
} from "../../utils/types/sessionTypes";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import TimeGroupedSessions from "../sessions/TimeGroupedSessions";
import { useAuth } from "../../utils/useAuth";

export default function SessionsTab() {
  const { user } = useAuth();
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
    useInfiniteApiQuery<HomepageSessionsResult>(
      queryKeys.HOMEPAGE_SESSIONS,
      "sess/homepage",
      !!user
    );

  useEffect(() => {
    if (data) {
      const sessions = data.pages.flatMap((page) => page.timed);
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
      {monthBasedSessions && (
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
      )}
    </>
  );
}
