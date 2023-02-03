import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import ErrorMessage from "./messages/ErrorMessage";
import LoadingMessage from "./messages/LoadingMessage";

export default function LinksPanel() {
  // const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["links", "homepage"],
    async () => {
      const response = await axios.get(`${url}/links/homepage`);
      return response.data;
    }
  );

  if (isLoading) {
    <LoadingMessage message="Summoning links..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  // console.log("data: ", data);

  return (
    <>
      {data && (
        <div className="mt-8 mb-32 flex flex-col space-y-8">
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="flex items-center space-x-3">
                <DrawingPinFilledIcon />
                <p className="text-md font-semibold">Pinned Links</p>
              </div>
              <div className="flex flex-col divide-y">
                {data.pinned.map((pin) => (
                  <div className="py-3">
                    <p className="text-sm">{pin.item.title}</p>
                    <a
                      href={pin.item.url}
                      target="_blank"
                      className="font-mono text-xs text-blue-600"
                    >
                      {pin.item.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1"></div>
          </div>
          {data.timeGroupedLinks.today.length > 0 && (
            <div>
              <p className="text-md font-semibold">Today</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedLinks.today.map((link) => (
                  <div className="py-3">
                    <p className="text-sm">{link.title}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      className="font-mono text-xs text-blue-600"
                    >
                      {link.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedLinks.yesterday.length > 0 && (
            <div>
              <p className="text-md font-semibold">Yesterday</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedLinks.yesterday.map((link) => (
                  <div className="py-3">
                    <p className="text-sm">{link.title}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      className="font-mono text-xs text-blue-600"
                    >
                      {link.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedLinks.earlierThisWeek.length > 0 && (
            <div>
              <p className="text-md font-semibold">Earlier This Week</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedLinks.earlierThisWeek.map((link) => (
                  <div className="py-3">
                    <p className="text-sm">{link.title}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      className="font-mono text-xs text-blue-600"
                    >
                      {link.url}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.timeGroupedLinks.earlierThisMonth.length > 0 && (
            <div>
              <p className="text-md font-semibold">Earlier This Month</p>
              <div className="flex flex-col divide-y">
                {data.timeGroupedLinks.earlierThisMonth.map((link) => (
                  <div className="py-3">
                    <p className="text-sm">{link.title}</p>
                    <a
                      href={link.url}
                      target="_blank"
                      className="font-mono text-xs text-blue-600"
                    >
                      {link.url}
                    </a>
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
