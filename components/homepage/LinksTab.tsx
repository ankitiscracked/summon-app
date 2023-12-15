import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import {
  getItemsGroupedAndSortedByMonths,
  useInfiniteApiQuery,
} from "../../utils/renderUtils";
import { LinkOrSessionArray } from "../../utils/types/commonTypes";
import { HomepageLinksResult, Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import Toast from "../common/Toast";

export default function LinksTab() {
  const [open, setOpen] = useState<boolean>(false);
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const [monthBasedLinks, setMonthBasedLinks] = useState<
    {
      month: string;
      items: Link[];
    }[]
  >();

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<HomepageLinksResult>("homepage_links", "LINK");

  // if (isFetching) {
  //   return <LoadingMessage itemTitle="Link" />;
  // }

  if (error) {
    return <ErrorMessage itemTitle="Link" />;
  }

  useEffect(() => {
    if (data) {
      const links = data.pages.flatMap((page) => page.timed);
      const monthBasedLinks = getItemsGroupedAndSortedByMonths(links);
      setMonthBasedLinks(monthBasedLinks);
    }
  }, [data]);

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
            <div className="mt-8 flex flex-col space-y-8">
              {monthBasedLinks.map((group, index) => (
                <TimeGroupedLinks
                  heading={group.month}
                  links={group.items}
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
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
