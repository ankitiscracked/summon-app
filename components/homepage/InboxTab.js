import { GlobeIcon, Link2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";

export default function InboxTab() {
  const auth = useAuth();
  const idToken = auth.user.getIdToken(true);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "inbox",
    async () => {
      const response = await axios.get(`${url}/inbox?offset=0&count=25`);
      return response.data;
    },
    {
      enabled: !!idToken,
    }
  );

  console.log("inbox data: ", data);

  if (isLoading) {
    return <LoadingMessage message="Summoning the inbox items" />;
  }

  if (error) {
    return <ErrorMessage message="Couldn't summon the inbox items" />;
  }

  return (
    <>
      {data ? (
        <div className="mt-8 flex flex-col divide-y">
          {data.map((inboxItem) => (
            <>
              {inboxItem.type === "LINK" ? (
                <div className="space-y-1 py-3">
                  <div className="flex items-center space-x-3">
                    <Link2Icon />
                    <p
                      className={`text-sm text-gray-700 ${
                        inboxItem.unread ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {inboxItem.item.title}
                    </p>
                  </div>
                  <a
                    className={`${
                      inboxItem.unread ? "font-semibold" : "font-normal"
                    } font-mono text-xs text-blue-600`}
                  >
                    {inboxItem.item.url}
                  </a>
                </div>
              ) : (
                <div className="space-y-2 py-3">
                  <div className="flex items-center space-x-3">
                    <GlobeIcon />
                    <p className="text-sm">{inboxItem.item.title}</p>
                  </div>
                  <div className="flex space-x-4">
                    <p className="border border-black px-1 font-mono text-xs">
                      {inboxItem.item.tabGroups.length} tab groups
                    </p>
                    <p className="border border-black px-1 font-mono text-xs">
                      {inboxItem.item.linkBundles.length} link bundles
                    </p>
                    <p className="border border-black px-1 font-mono text-xs">
                      {inboxItem.item.miscLinks.length} other links{" "}
                    </p>
                  </div>
                </div>
              )}
            </>
          ))}
        </div>
      ) : (
        <div className="flex h-96 items-center justify-center">
          <div>
            <p>Shoot! Inbox is empty.</p>
          </div>
        </div>
      )}
    </>
  );
}
