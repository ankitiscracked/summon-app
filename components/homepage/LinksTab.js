import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

function Links(links, heading, isPinned) {
  return (
    <div>
      {heading && <p className="text-md font-semibold">{heading}</p>}
      {links ? (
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
      ) : (
        <>
          {isPinned && (
            <div className="flex items-center justify-center">
              <p>No pinned Links found</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function LinksTab() {
  const auth = useAuth();
  const idToken = auth.user.getIdToken(true);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["links", "homepage"],
    async () => {
      const response = await axios.get(
        `${url}/links/homepage?count=50&offset=0`
      );
      return response.data;
    },
    {
      enabled: !!idToken,
    }
  );

  if (isLoading) {
    <LoadingMessage message="Summoning links..." />;
  }

  if (error) {
    <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />;
  }

  console.log("links data: ", data);

  return (
    <>
      {data && (
        <div className="mt-8 mb-32 flex flex-col space-y-8">
          <div className="flex items-center space-x-3">
            <DrawingPinFilledIcon />
            <p className="text-md font-semibold">Pinned Links</p>
          </div>
          <div className="grid grid-cols-4 gap-4">
            {/* <Links links={data.pinned} isPinned={true} /> */}
          </div>

          {data.timeGroupedLinks && (
            <>
              <Links links={data.timeGroupedLinks.today} heading="Today" />
              <Links
                links={data.timeGroupedLinks.yesterday}
                heading="Yesterday"
              />
              <Links
                links={data.timeGroupedLinks.earlierThisWeek}
                heading="Earlier This Week"
              />
              <Links
                links={data.timeGroupedLinks.earlierThisMonth}
                heading="Earlier This Month"
              />
            </>
          )}
        </div>
      )}
    </>
  );
}
