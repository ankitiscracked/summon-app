import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import LoadingMessage from "../../components/messages/LoadingMessage";
import { useInfiniteApiQuery } from "../../utils/renderUtils";

import { Link2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useQueryClient } from "react-query";
import ProtectedPage from "../../components/common/ProtectedPage";
import StreamContextProvider from "../../components/streams/StreamContextProvider";
import { StreamsItemsGrid } from "../../components/streams/StreamItemsGrid";
import { SUMMON_API_BASE } from "../../utils/constants";
import { Stream } from "../../utils/types/streamTypes";
import { useAuth } from "../../utils/useAuth";
import ItemTitle from "../../components/common/ItemTitle";
import ItemDescription from "../../components/common/ItemDescription";

function PublishContainer({ stream }: { stream: Stream }) {
  const { currentUser: user } = useAuth();
  const qc = useQueryClient();

  const [isPublishing, setIsPublishing] = useState(false);

  async function publishStream(publish: boolean) {
    setIsPublishing(true);
    try {
      await axios.put(
        `${SUMMON_API_BASE}/streams/${stream.id}/${
          publish ? "publish" : "unpublish"
        }`,
        {},
        { headers: { idToken: await user.getIdToken() } }
      );

      qc.invalidateQueries(["stream", stream.id]);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }
  return (
    <div className="flex items-center gap-8">
      {stream.published && (
        <>
          <a
            href={`${window.location.origin}/public/streams/${stream.publishedUuid}`}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-blue-700 max-sm:hidden lg:visible"
          >
            Visit public link
          </a>
          <a
            href={`${window.location.origin}/public/streams/${stream.publishedUuid}`}
            target="_blank"
            rel="noreferrer"
            className="hover:cursor-pointer lg:hidden"
          >
            <Link2Icon className="h-6 w-6 text-gray-600" />
          </a>
        </>
      )}

      <button
        disabled={isPublishing}
        onClick={() =>
          stream.published ? publishStream(false) : publishStream(true)
        }
        className="flex h-min items-center rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
      >
        {isPublishing
          ? stream.published
            ? "Unpublishing..."
            : "Publishing..."
          : stream.published
          ? "Unpublish"
          : "Publish"}
      </button>
    </div>
  );
}

function SingleStreamResult({ streamId }: { streamId: string }) {
  const { currentUser: user } = useAuth();
  const router = useRouter();
  const lastItemRef = useRef<HTMLDivElement>();

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<Stream & { nextPage: number }>(
      ["stream", streamId],
      `streams/${streamId}`,
      !!router.query.stream && !!user
    );

  useEffect(() => {
    if (lastItemRef.current) {
      const rect = lastItemRef.current.getBoundingClientRect();
      if (rect.top >= 0 && rect.bottom <= window.innerHeight && hasNextPage) {
        fetchNextPage();
      }
    }
  });

  if (isFetching && !data) {
    return <LoadingMessage itemTitle="your stream of consciousness" />;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <>
      {data && (
        <div className="m-4 lg:m-8">
          <div className="flex items-center justify-between">
            {/* <span className="w-[40%] text-lg font-bold text-amber-900 lg:mt-2 lg:text-2xl">
              {data.pages[0].title}
            </span> */}
            <div className="flex w-[50%] flex-col">
              <ItemTitle
                value={data.pages[0].title}
                itemType="STREAM"
                itemId={streamId}
                className="px-2 py-1 text-left text-lg font-bold text-amber-900 hover:rounded-md hover:bg-orange-100 lg:mt-2 lg:text-2xl"
              />
              <ItemDescription
                value={data.pages[0].description}
                itemType="STREAM"
                itemId={streamId}
                className="mt-4 p-2 text-left text-gray-500 hover:rounded-md hover:bg-orange-100"
              />
            </div>

            <PublishContainer stream={data.pages[0]} />
          </div>
          <InfiniteScroll
            dataLength={data.pages.length || 0}
            next={fetchNextPage}
            hasMore={hasNextPage}
            loader={
              <div className="mt-4 flex justify-center text-gray-500">
                <span>Loading more ...</span>
              </div>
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
            <StreamsItemsGrid
              items={data.pages.flatMap((page) => page.items)}
              ref={lastItemRef}
            />
          </InfiniteScroll>
          {/* <QuickNotePopover streamId={streamId} /> */}
        </div>
      )}
    </>
  );
}

export default function SingleStream() {
  const router = useRouter();
  const streamId = router.query.stream as string;

  return (
    <ProtectedPage>
      <Layout>
        <StreamContextProvider
          streamId={streamId}
          children={<SingleStreamResult streamId={streamId} />}
        />
      </Layout>
    </ProtectedPage>
  );
}
