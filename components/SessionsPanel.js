import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import ErrorMessage from "./messages/ErrorMessage";
import LoadingMessage from "./messages/LoadingMessage";

export default function SessionsPanel() {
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
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <DrawingPinFilledIcon />
                <p className="text-md font-semibold">Pinned Sessions</p>
              </div>
              <div className="flex flex-col divide-y">
                {data.pinned.map((pin) => (
                  <div className="space-y-3 py-4">
                    <p className="text-sm">{pin.item.title}</p>
                    <div className="flex space-x-4">
                      <p className="border border-black px-1 font-mono text-xs">
                        {pin.item.tabGroups.length} tab groups
                      </p>
                      <p className="border border-black px-1 font-mono text-xs">
                        {pin.item.linkBundles.length} link bundles
                      </p>
                      <p className="border border-black px-1 font-mono text-xs">
                        {pin.item.miscLinks.length} other links{" "}
                      </p>
                    </div>
                    <p className=" text-xs">
                      Last resumed on: {pin.item.lastOpenedOn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1"></div>
          </div>

          {data.timeGroupedSessions.today.length > 0 && (
            <div>
              <p className="text-md font-semibold">Today</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedSessions.today.map((session) => (
                  <div className="space-y-3 py-4">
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
                    <p className=" text-xs">
                      Last resumed on: {session.lastOpenedOn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedSessions.yesterday.length > 0 && (
            <div>
              <p className="text-md font-semibold">Yesterday</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedSessions.yesterday.map((session) => (
                  <div className="space-y-3 py-4">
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
                    <p className=" text-xs">
                      Last resumed on: {session.lastOpenedOn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedSessions.earlierThisWeek.length > 0 && (
            <div>
              <p className="text-md font-semibold">Earlier This Week</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedSessions.earlierThisWeek.map((session) => (
                  <div className="space-y-3 py-4">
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
                    <p className=" text-xs">
                      Last resumed on: {session.lastOpenedOn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedSessions.earlierThisMonth.length > 0 && (
            <div>
              <p className="text-md font-semibold">Earlier This Month</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedSessions.earlierThisMonth.map((session) => (
                  <div className="space-y-3 py-4">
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
                    <p className=" text-xs">
                      Last resumed on: {session.lastOpenedOn}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
