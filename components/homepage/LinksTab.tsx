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

export default function LinksTab() {
  const { user } = useAuth();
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
      {monthBasedLinks && (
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
      )}
    </LinkActionsContextProvider>
  );
}
