import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/renderUtils";
import { Links } from "../../utils/types";
import Fallback from "../common/Fallback";
import PinnedLinks from "../links/PinnedLinks";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

export default function LinksTab() {
  const { isLoading, error, data } = useApiQuery<Links>(
    ["links", "homepage"],
    "/links/homepage?count=50&offset=0"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Link" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Link" />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 mb-32 flex flex-col space-y-8">
          <ErrorBoundary FallbackComponent={Fallback}>
            <PinnedLinks pinned={data.pinned} />
          </ErrorBoundary>

          {data.timeGroupedLinks && (
            <>
              <ErrorBoundary FallbackComponent={Fallback}>
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.today}
                  heading="Today"
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.yesterday}
                  heading="Yesterday"
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.earlierThisWeek}
                  heading="Earlier This Week"
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.earlierThisMonth}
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
