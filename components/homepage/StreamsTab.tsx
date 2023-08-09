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
        <div className="mt-8 flex flex-col space-y-2 divide-y">
          {data.map((stream) => (
            <Link
              className="p-2"
              href={{
                pathname: "/streams/[stream]",
                query: { stream: stream.id },
              }}
              key={stream.id}
            >
              {stream.title}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
