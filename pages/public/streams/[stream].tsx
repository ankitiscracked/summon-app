import { useRouter } from "next/router";
import { queryKeys } from "../../../utils/constants";
import { useInfiniteApiQuery } from "../../../utils/renderUtils";
import { Stream, StreamItem } from "../../../utils/types/streamTypes";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import LoadingMessage from "../../../components/messages/LoadingMessage";
import ErrorMessage from "../../../components/messages/ErrorMessage";
import InfiniteScroll from "react-infinite-scroll-component";
import StreamsItemsGrid from "../../../components/streams/StreamItemsGrid";
import Layout from "../../../components/Layout";
import { StreamContext } from "../../../utils/appUtils";
import StreamContextProvider from "../../../components/streams/StreamContextProvider";
import _ from "lodash";

export default function SinglePublicStream() {
  const router = useRouter();
  const streamId = router.query.stream as string;

  const [perDayItems, setPerDayItems] = useState<
    {
      date: string;
      items: StreamItem[];
    }[]
  >();

  const getItemsGroupedAndSortedByDate = (items: StreamItem[]) => {
    const itemsByDate: { [date: string]: StreamItem[] } = items?.reduce(
      (accumulator, currentObject) => {
        const dateKey = dayjs(currentObject.createdOn).format("DD MMMM YYYY");
        const currGroup = accumulator[dateKey] ?? [];
        return { ...accumulator, [dateKey]: [...currGroup, currentObject] };
      },
      {}
    );

    return Object.entries(itemsByDate)
      .sort((a, b) => dayjs(b[0]).unix() - dayjs(a[0]).unix())
      .map(([date, items]) => ({ date: date, items }));
  };

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<Stream & { nextPage: number }>(
      queryKeys.PUBLIC_STREAM,
      `public/streams/${streamId}`
    );

  useEffect(() => {
    if (data) {
      const items = data.pages.flatMap((page) => page.items);
      setPerDayItems(getItemsGroupedAndSortedByDate(items));
    }
  }, [data]);

  if (isFetching && _.isEmpty(perDayItems)) {
    return <LoadingMessage itemTitle="stream" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="stream" />;
  }

  return (
    <StreamContextProvider streamId="">
      {perDayItems && (
        <>
          <InfiniteScroll
            dataLength={data.pages.length || 0}
            next={fetchNextPage}
            hasMore={hasNextPage}
            loader={<h4>Loading...</h4>}
            scrollThreshold={"500px"}
          >
            <div className="mt-4 flex flex-col space-y-8">
              {perDayItems.map((group, index) => (
                <div key={index}>
                  <span className="font-semibold text-gray-700">
                    {group.date}
                  </span>
                  <StreamsItemsGrid items={group.items} />
                </div>
              ))}
            </div>
          </InfiniteScroll>
        </>
      )}
    </StreamContextProvider>
  );
}
