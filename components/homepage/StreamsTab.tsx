import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import { Streams } from "../../utils/types/streamTypes";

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
                <Link
                  className="rounded-md border shadow-sm"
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
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-12">
            <span className="text-md font-semibold">All Streams</span>
            <div className="mt-4 grid grid-cols-5 gap-4">
              {data.recent.map((stream) => (
                <Link
                  className="rounded-md border shadow-sm"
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
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
