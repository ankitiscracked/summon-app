import axios from "axios";
import { ErrorBoundary } from "react-error-boundary";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import Fallback from "../common/Fallback";
import PinnedLinks from "../links/PinnedLinks";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

export default function LinksTab() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["links", "homepage"],
    async () => {
      const response = await axios.get(
        `${url}/links/homepage?count=50&offset=0`,
        {
          headers: { idToken: await user.getIdToken(true) },
        }
      );
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  if (isLoading) {
    <LoadingMessage message="Summoning links..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 mb-32 flex flex-col space-y-8">
          <ErrorBoundary fallback={Fallback}>
            <PinnedLinks pinned={data.pinned} />
          </ErrorBoundary>

          {data.timeGroupedLinks && (
            <>
              <ErrorBoundary fallback={Fallback}>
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
