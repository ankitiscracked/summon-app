import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

function Links(links, heading) {
  return (
    <div>
      {heading && <p className="text-md font-semibold">{heading}</p>}
      <div className="flex flex-col divide-y">
        {links.map((link) => (
          <div className="py-3" key={link.id}>
            <p className="text-sm">{link.title}</p>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs text-blue-600"
            >
              {link.url}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function LinksTab() {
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

  const { pinned, timeGroupedLinks } = data;

  if (isLoading) {
    <LoadingMessage message="Summoning links..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  return (
    <>
      <div className="mt-8 mb-32 flex flex-col space-y-8">
        <div className="flex items-center space-x-3">
          <DrawingPinFilledIcon />
          <p className="text-md font-semibold">Pinned Links</p>
        </div>
        <div className="grid grid-cols-4 gap-4">
          {pinned.length > 0 && <Links links={pinned} />}
        </div>

        {timeGroupedLinks.today.length > 0 && (
          <Links links={timeGroupedLinks.today} heading="Today" />
        )}

        {timeGroupedLinks.yesterday.length > 0 && (
          <Links links={timeGroupedLinks.today} heading="Yesterday" />
        )}

        {timeGroupedLinks.earlierThisWeek.length > 0 && (
          <Links links={timeGroupedLinks.today} heading="Earlier This Week" />
        )}

        {timeGroupedLinks.earlierThisMonth.length > 0 && (
          <Links links={timeGroupedLinks.today} heading="Earlier This Month" />
        )}
      </div>
    </>
  );
}
