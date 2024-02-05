import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  getItemsGroupedAndSortedByMonths,
  useInfiniteApiQuery,
} from "../../utils/renderUtils";
import { HomepageLinksResult, Link } from "../../utils/types/linkTypes";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import { queryKeys } from "../../utils/constants";
import LoadingMessage from "../messages/LoadingMessage";
import _ from "lodash";
import { useAuth } from "../../utils/useAuth";

export default function LinksTab() {
  const { user } = useAuth();
  const [monthBasedLinks, setMonthBasedLinks] = useState<
    {
      month: string;
      items: Link[];
    }[]
  >();

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<HomepageLinksResult>(
      queryKeys.HOMEPAGE_LINKS,
      "links/homepage",
      !!user
    );

  useEffect(() => {
    if (data) {
      const links = data.pages.flatMap((page) => page.timed);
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
    <>
      {monthBasedLinks && (
        <>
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
        </>
      )}
    </>
  );
}
