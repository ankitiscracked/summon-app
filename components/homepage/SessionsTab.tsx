import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/renderUtils";
import { Sessions } from "../../utils/types";
import Fallback from "../common/Fallback";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import PinnedSessions from "../sessions/PinnedSession";
import TimeGroupedSessions from "../sessions/TimeGroupedSessions";

export default function SessionsTab() {
  const { isLoading, error, data } = useApiQuery<Sessions>(
    ["sessions", "homepage"],
    "/sess/homepage?count=50&offset=0"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Session" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Session" />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 flex flex-col space-y-8">
          <ErrorBoundary FallbackComponent={Fallback}>
            <PinnedSessions pinned={data.pinned} />
          </ErrorBoundary>
          {data.timeGroupedSessions && (
            <>
              <ErrorBoundary FallbackComponent={Fallback}>
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.today}
                  heading="Today"
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.yesterday}
                  heading="Yesterday"
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.earlierThisWeek}
                  heading="Earlier This Week"
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.earlierThisMonth}
                  heading="Earlier This Month"
                />
              </ErrorBoundary>
            </>
          )}
        </div>
      )}
    </>
  );
}
