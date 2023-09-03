import Link from "next/link";
import { useApiQuery } from "../../utils/renderUtils";
import { Stream } from "../../utils/types";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

export default function StreamsTab() {
  const { isLoading, error, data } = useApiQuery<Stream[]>(
    ["streams"],
    "/streams"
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
        <div className="mt-8 flex space-x-8">
          {data.map((stream) => (
            // <Link
            //   className="p-2"
            //   href={{
            //     pathname: "/streams/[stream]",
            //     query: { stream: stream.id },
            //   }}
            //   key={stream.id}
            // >
            //   {stream.title}
            // </Link>

            <Link
              className="w-48 rounded-md border-2 border-dotted"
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
                {/* <div className="flex-1"></div> */}
                <div className="">
                  <span
                    style={{ color: stream.fgColor }}
                    className="text-3xl font-bold text-gray-700"
                  >
                    {stream.title}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
