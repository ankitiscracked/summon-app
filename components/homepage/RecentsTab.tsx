import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/hooks";
import { RecentItems } from "../../utils/types";
import Fallback from "../common/Fallback";
import RecentLinks from "../links/RecentLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import RecentSessions from "../sessions/RecentSessions";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";

export default function RecentsTab() {
  const { isLoading, error, data } = useApiQuery<RecentItems>(
    "recentItems",
    "/recent/objects"
  );

  if (isLoading) {
    return (
      <LoadingMessage message="Summoning recent links, sessions, projects and notes" />
    );
  }

  if (error) {
    return (
      <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />
    );
  }

  return (
    <>
      {data && (
        <div>
          <div className="mt-6 grid grid-cols-2 gap-16">
            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentLinks links={data.links} heading="Recent Links" />
            </ErrorBoundary>

            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentSessions
                sessions={data.sessions}
                heading="Recent Sessions"
              />
            </ErrorBoundary>

            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentTopics topics={data.topics} heading="Recent Topics" />
            </ErrorBoundary>

            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentTags tags={data.tags} heading="Recent Tags" />
            </ErrorBoundary>
          </div>
        </div>
      )}
    </>
  );
}
