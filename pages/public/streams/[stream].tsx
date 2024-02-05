import dayjs from "dayjs";
import _ from "lodash";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import PublicHeader from "../../../components/common/PublicHeader";
import ErrorMessage from "../../../components/messages/ErrorMessage";
import LoadingMessage from "../../../components/messages/LoadingMessage";
import { PublicStreamItemsGrid } from "../../../components/streams/PublicStreamItemsGrid";
import StreamContextProvider from "../../../components/streams/StreamContextProvider";
import { queryKeys } from "../../../utils/constants";
import { useInfiniteApiQuery } from "../../../utils/renderUtils";
import { Stream, StreamItem } from "../../../utils/types/streamTypes";

function PublicStreamHeader({ title }: { title: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-2xl font-bold text-amber-800">{title}</span>
      <Link
        className="rounded-full border border-amber-800 bg-amber-50 px-2 py-1 text-sm font-semibold text-amber-900"
        href={"/"}
        target="_blank"
      >
        Start your stream
      </Link>
    </div>
  );
}

export default function SinglePublicStream() {
  const router = useRouter();
  const streamId = router.query.stream as string;
  const [title, setTitle] = useState<string>();
  const [loadNextPage, setLoadNextPage] = useState(false);
  const lastItemRef = useRef<HTMLDivElement>();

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
      `public/streams/${streamId}`,
      !!router.query.stream
    );

  useEffect(() => {
    if (data) {
      if (!title) setTitle(data.pages[0].title);
      const items = data.pages.flatMap((page) => page.items);
      setPerDayItems(getItemsGroupedAndSortedByDate(items));
    }
  }, [data]);

  useEffect(() => {
    if (lastItemRef.current) {
      const rect = lastItemRef.current.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight) {
        setLoadNextPage(true);
      } else setLoadNextPage(false);
    }
  });

  if (isFetching && _.isEmpty(perDayItems)) {
    return <LoadingMessage itemTitle="stream" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="stream" />;
  }

  return (
    <>
      <PublicHeader />
      <div className="mt-8 px-16">
        <PublicStreamHeader title={title}></PublicStreamHeader>
        <StreamContextProvider streamId="">
          {perDayItems && (
            <>
              <InfiniteScroll
                dataLength={data.pages.length || 0}
                next={fetchNextPage}
                hasMore={hasNextPage}
                loader={
                  !loadNextPage && !_.isEmpty(perDayItems) ? (
                    <h4>Loading...</h4>
                  ) : (
                    <></>
                  )
                }
                scrollThreshold={0.8}
                endMessage={
                  <div className="flex justify-center">
                    <span className="mt-8 text-lg font-semibold text-amber-900/50">
                      {`You've seen all the items`}
                    </span>
                  </div>
                }
              >
                <div className="mt-4 flex flex-col space-y-8">
                  {perDayItems.map((group, index) => (
                    <div key={index}>
                      <span className="font-semibold text-gray-700">
                        {group.date}
                      </span>
                      <PublicStreamItemsGrid
                        items={group.items}
                        fetchNextPage={fetchNextPage}
                        lgColumns="lg:columns-5"
                        ref={lastItemRef}
                      />
                    </div>
                  ))}

                  {(loadNextPage || _.isEmpty(perDayItems)) && (
                    <div className="flex justify-center">
                      <button
                        onClick={() => fetchNextPage()}
                        className="mt-4 border-amber-900/50 bg-amber-50 p-2 text-amber-800"
                      >
                        Load more
                      </button>
                    </div>
                  )}
                </div>
              </InfiniteScroll>
            </>
          )}
        </StreamContextProvider>
      </div>
    </>
  );
}
