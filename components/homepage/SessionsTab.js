import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

function Sessions(sessions, heading) {
  return (
    <div>
      {<p className="text-md font-semibold">{heading}</p>}
      <div className="flex flex-col divide-y">
        {sessions.map((session) => (
          <div className="space-y-3 py-4" key={session.id}>
            <p className="text-sm">{session.title}</p>
            <div className="flex space-x-4">
              <p className="border border-black px-1 font-mono text-xs">
                {session.tabGroups.length} tab groups
              </p>
              <p className="border border-black px-1 font-mono text-xs">
                {session.linkBundles.length} link bundles
              </p>
              <p className="border border-black px-1 font-mono text-xs">
                {session.miscLinks.length} other links{" "}
              </p>
            </div>
            <p className=" text-xs">Last resumed on: {session.lastOpenedOn}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SessionsTab() {
  // const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["sessions", "homepage"],
    async () => {
      const response = await axios.get(`${url}/sessions/homepage`);
      return response.data;
    }
  );

  const { pinned, timeGroupedSessions } = data;

  if (isLoading) {
    <LoadingMessage message="Summoning sessions..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <div className="mt-8 flex flex-col space-y-8">
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Sessions</p>
      </div>

      <div className="grid grid-cols-4 gap-4">
        <Sessions sessions={pinned} />
      </div>

      {timeGroupedSessions.today.length > 0 && (
        <Sessions sessions={timeGroupedSessions.today} heading="Today" />
      )}

      {timeGroupedSessions.yesterday.length > 0 && (
        <Sessions
          sessions={timeGroupedSessions.yesterday}
          heading="Yesterday"
        />
      )}

      {timeGroupedSessions.earlierThisWeek.length > 0 && (
        <Sessions
          sessions={timeGroupedSessions.earlierThisWeek}
          heading="Earlier This Week"
        />
      )}

      {data.timeGroupedSessions.earlierThisMonth.length > 0 && (
        <Sessions
          sessions={timeGroupedSessions.earlierThisMonth}
          heading="Earlier This Month"
        />
      )}
    </div>
  );
}
