import { GlobeIcon, Link2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import InboxLink from "../links/InboxLink";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import InboxSession from "../sessions/InboxSession";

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
          {data.map((inboxItem) =>
            inboxItem.type === "LINK" ? (
              <InboxLink inboxItem={inboxItem} />
            ) : (
              <InboxSession inboxItem={inboxItem} />
            )
          )}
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
