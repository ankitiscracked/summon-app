import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import { Stream, Streams } from "../../utils/types/streamTypes";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import DeleteItemAlert from "../streams/DeleteItemAlert";
import { STREAM, queryKeys } from "../../utils/constants";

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
          className="lgp-4 flex h-full flex-col p-2"
          style={{ backgroundColor: stream.bgColor }}
        >
          <span
            style={{ color: stream.fgColor }}
            className="text-[13px] font-semibold text-gray-700 lg:text-xl"
          >
            {stream.title}
          </span>

          {stream.description ? (
            <span
              style={{ color: stream.fgColor }}
              className="text-[13px] font-semibold text-gray-700 lg:text-xl"
            >
              {stream.title}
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
      {data && (
        <div>
          <section className="mt-8">
            <span className="text-md font-semibold text-gray-800">
              Top Streams
            </span>
            <div className="mt-4 grid  grid-cols-3 gap-4 text-gray-800 lg:grid-cols-5">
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
      )}
    </>
  );
}
