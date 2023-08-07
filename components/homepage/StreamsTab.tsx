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
      {data && data.map((stream) => <div key={stream.id}>{stream.title}</div>)}
    </>
  );
}
