import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import PinnedSessions from "../sessions/PinnedSession";
import TimeGroupedSessions from "../sessions/TimeGroupedSessions";

export default function SessionsTab() {
  const auth = useAuth();
  const idToken = auth.user.getIdToken(true);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["sessions", "homepage"],
    async () => {
      const response = await axios.get(
        `${url}/sess/homepage?count=50&offset=0`,
        {
          headers: { idToken: idToken },
        }
      );
      return response.data;
    },
    { enabled: !!idToken }
  );

  if (isLoading) {
    <LoadingMessage message="Summoning sessions..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 flex flex-col space-y-8">
          <PinnedSessions pinned={data.pinned} />
          {data.timeGroupedSessions && (
            <>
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
            </>
          )}
        </div>
      )}
    </>
  );
}
