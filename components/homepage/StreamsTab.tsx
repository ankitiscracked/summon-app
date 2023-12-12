import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import { Stream, Streams } from "../../utils/types/streamTypes";
import { TrashIcon } from "@heroicons/react/24/outline";

function StreamCard({ stream }: { stream: Stream }) {
  return (
    <Link
      className="group rounded-md border shadow-sm"
      key={stream.id}
      href={{
        pathname: "/streams/[stream]",
        query: { stream: stream.id },
      }}
    >
      <div
        className="flex h-full flex-col  p-4"
        style={{ backgroundColor: stream.bgColor }}
      >
        <span
          style={{ color: stream.fgColor }}
          className="text-xl font-semibold text-gray-700"
        >
          {stream.title}
        </span>
        <div className="flex items-center justify-between">
          <input
            style={{ backgroundColor: stream.bgColor, color: stream.fgColor }}
            className="mt-2 w-[90%] rounded-md py-1 text-xs hover:bg-white focus:outline-none"
            placeholder="Add a little description"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
          />
          <TrashIcon className="hidden h-4 w-4 group-hover:block" />
        </div>
      </div>
    </Link>
  );
}

export default function StreamsTab() {
  const { isLoading, error, data } = useApiQuery<Streams>(
    ["streams", "homepage"],
    "/streams/homepage"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Stream" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Stream" />;
  }

  console.log(data);

  return (
    <>
      {data && (
        <div>
          <section className="mt-8">
            <span className="text-md font-semibold">Top Streams</span>
            <div className="mt-4 grid grid-cols-5 gap-4">
              {data.top.map((stream) => (
                <StreamCard stream={stream} key={stream.id} />
              ))}
            </div>
          </section>

          <section className="mt-12">
            <span className="text-md font-semibold">All Streams</span>
            <div className="mt-4 grid grid-cols-5 gap-4">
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
