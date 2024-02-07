import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import LoadingMessage from "../../components/messages/LoadingMessage";
import QuickNotePopover from "../../components/streams/QuickNotePopover";
import { useInfiniteApiQuery } from "../../utils/renderUtils";

import axios from "axios";
import _ from "lodash";
import { useEffect, useRef, useState } from "react";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import StreamContextProvider from "../../components/streams/StreamContextProvider";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useRedirectToHome } from "../../utils/hooks";
import { Stream } from "../../utils/types/streamTypes";
import { useAuth } from "../../utils/useAuth";
import InfiniteScroll from "react-infinite-scroll-component";
import { StreamsItemsGrid } from "../../components/streams/StreamItemsGrid";
import { Link2Icon } from "@radix-ui/react-icons";

function PublishContainer({ stream }: { stream: Stream }) {
  const { user } = useAuth();

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUuid, setpublishedUuid] = useState();

  async function publishStream(publish: boolean) {
    setIsPublishing(true);
    try {
      const response = await axios.put(
        `${SUMMON_API_BASE}/streams/${stream.id}/${
          publish ? "publish" : "unpublish"
        }`,
        {},
        { headers: { idToken: await user.getIdToken() } }
      );

      publish
        ? setpublishedUuid(response.data.publishedUuid)
        : setpublishedUuid(null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }
  return (
    <>
      {publishedUuid || stream.published ? (
        <div className="flex items-center gap-8">
          <a
            href={`${window.location.origin}/public/streams/${
              publishedUuid ?? stream.publishedUuid
            }`}
            target="_blank"
            rel="noreferrer"
            className="hidden text-sm text-blue-700 lg:visible"
          >
            Visit public link
          </a>
          <a
            href={`${window.location.origin}/public/streams/${
              publishedUuid ?? stream.publishedUuid
            }`}
            target="_blank"
            rel="noreferrer"
            className="hover:cursor-pointer lg:hidden"
          >
            <Link2Icon className="h-6 w-6 text-gray-600" />
          </a>

          <button
            disabled={isPublishing}
            onClick={() => publishStream(false)}
            className="flex h-min items-center rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
          >
            {isPublishing ? "Unpublishing..." : "Unpublish"}
          </button>
        </div>
      ) : (
        <button
          disabled={isPublishing}
          onClick={() => publishStream(true)}
          className="flex h-min items-center rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          {isPublishing ? "Publishing..." : "Publish"}
        </button>
      )}
    </>
  );
}

function SingleStreamResult({ streamId }: { streamId: string }) {
  const { user } = useAuth();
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
            <span className="w-[40%] text-lg font-bold text-amber-900 lg:mt-2 lg:text-2xl">
              {data.pages[0].title}
            </span>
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
          <QuickNotePopover streamId={streamId} />
        </div>
      )}
    </>
  );
}

export default function SingleStream() {
  useRedirectToHome(<SummonSplashScreen />);

  const router = useRouter();
  const streamId = router.query.stream as string;

  return (
    <Layout>
      <StreamContextProvider
        streamId={streamId}
        children={<SingleStreamResult streamId={streamId} />}
      />
    </Layout>
  );
}
