import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import { Stream, Streams } from "../../utils/types/streamTypes";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import DeleteItemAlert from "../streams/DeleteItemAlert";
import { STREAM, queryKeys } from "../../utils/constants";
import _ from "lodash";

function EmptyState() {
  return (
    <div className="mt-32 flex flex-col items-start px-32 ">
      <span className="text-lg font-semibold text-amber-900">
        Here&#39;s how to get started with{" "}
        <a
          className="underline"
          href="https://www.notion.so/What-are-streams-51922bce558742e0a459a1e160217e80?pvs=4"
          target="_blank"
          rel="noreferrer"
        >
          streams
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
            While saving the current webpage link, search for any existing
            stream from the select box or create a new one with the entered
            search query. <br /> If you select an existing stream, the link will
            be saved into it. Otherwise, a new stream will be created with that
            link as the sole item.
          </span>
        </div>

        <div>
          <span className="block w-max rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            2. Use the telegram bot
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While saving any link, image link, snippet or note, you can choose a
            stream for that item to save into. <br />
            You can also create a stream with the{" "}
            <span className="rounded-md bg-amber-100 px-1 py-0.5 font-mono text-xs text-orange-900">
              /createstream
            </span>{" "}
            bot command by providing a title and an optional description.
          </span>
        </div>

        <div>
          <span className="block w-max rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            3. Use link and stream item actions
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While selecting links or stream items, use the option to add them to
            an existing stream or a new one. <br />
            If you select an existing stream, the items will be saved into it.
            Otherwise, a new stream will be created with those items.
          </span>
        </div>
      </div>
    </div>
  );
}

function StreamCard({ stream }: { stream: Stream }) {
  return (
    <div className="group relative rounded-md border shadow-sm">
      <Link
        className=""
        key={stream.id}
        href={{
          pathname: "/streams/[stream]",
          query: { stream: stream.id },
        }}
      >
        <div
          className="flex h-full flex-col p-2 lg:p-4"
          style={{ backgroundColor: stream.bgColor }}
        >
          <span
            style={{ color: stream.fgColor }}
            className="text-[13px] font-semibold text-gray-700 lg:text-xl"
          >
            {stream.title}
          </span>

          {stream.description ? (
            <span className="mt-2 text-[12px] text-gray-500">
              {stream.description}
            </span>
          ) : (
            <div className="items-center justify-between lg:flex">
              <input
                style={{
                  backgroundColor: stream.bgColor,
                  color: stream.fgColor,
                }}
                className="mt-2 w-[90%] rounded-md py-1 text-[10px] hover:bg-white focus:outline-none lg:text-xs"
                placeholder="Add description"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              />
            </div>
          )}
        </div>
      </Link>

      <DeleteItemAlert
        itemId={stream.id}
        itemType={STREAM}
        queryKey={queryKeys.HOMEPAGE_STREAMS}
      />
    </div>
  );
}

export default function StreamsTab() {
  const { isLoading, error, data } = useApiQuery<Streams>(
    queryKeys.HOMEPAGE_STREAMS,
    "/streams/homepage"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Stream" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Stream" />;
  }

  return (
    <>
      {data && !_.isEmpty(data.top) && !_.isEmpty(data.recent) ? (
        <div>
          <section className="mt-8">
            <span className="text-md font-semibold text-gray-800">
              Top Streams
            </span>
            <div className="mt-4 grid grid-cols-3 gap-4 text-gray-800 lg:grid-cols-5">
              {data.top.map((stream) => (
                <StreamCard stream={stream} key={stream.id} />
              ))}
            </div>
          </section>

          <section className="mt-12">
            <span className="text-md font-semibold">All Streams</span>
            <div className="mt-4 grid grid-cols-3 gap-4 lg:grid-cols-5">
              {data.recent.map((stream) => (
                <StreamCard stream={stream} key={stream.id} />
              ))}
            </div>
          </section>
        </div>
      ) : (
        <EmptyState />
      )}
    </>
  );
}
