import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import LoadingMessage from "../../components/messages/LoadingMessage";
import QuickNotePopover from "../../components/streams/QuickNotePopover";
import { useApiQuery } from "../../utils/renderUtils";

import axios from "axios";
import { useState } from "react";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import StreamContextProvider from "../../components/streams/StreamContextProvider";
import StreamsItemsGrid from "../../components/streams/StreamItemsGrid";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useRedirectToHome } from "../../utils/hooks";
import { Stream } from "../../utils/types/streamTypes";
import { useAuth } from "../../utils/useAuth";

function PublishContainer({ stream }: { stream: Stream }) {
  const { user } = useAuth();

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishUrl, setPublishUrl] = useState();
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

      publish ? setPublishUrl(response.data.publishUrl) : setPublishUrl(null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }
  return (
    <>
      {publishUrl || stream.published ? (
        <div className="flex items-center gap-24">
          <div className="rounded-md bg-orange-50 px-2 py-1">
            <span className="text-xs text-gray-700">Published at </span>
            <a
              href={
                publishUrl ??
                `http://localhost:3000/public/streams/${stream.publishedUuid}`
              }
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-700"
            >
              {publishUrl ??
                `http://localhost:3000/public/streams/${stream.publishedUuid}`}
            </a>
          </div>

          <button
            disabled={isPublishing}
            onClick={() => publishStream(false)}
            className="rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
          >
            {isPublishing ? "Unpublishing..." : "Unpublish"}
          </button>
        </div>
      ) : (
        <button
          disabled={isPublishing}
          onClick={() => publishStream(true)}
          className="rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          {isPublishing ? "Publishing..." : "Publish"}
        </button>
      )}
    </>
  );
}

function SingleStreamResult({ streamId }: { streamId: string }) {
  const { data, error, isLoading } = useApiQuery<Stream>(
    ["stream", streamId],
    `/streams/${streamId}`
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="your stream of consciousness" />;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <>
      {data && (
        <div className="py-4 px-4 lg:px-8 lg:py-8">
          <div className="flex justify-between">
            <span className="text-lg font-bold text-amber-900 lg:mt-2 lg:text-2xl">
              {data.title}
            </span>
            <PublishContainer stream={data} />
          </div>

          <StreamsItemsGrid items={data.items} />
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
