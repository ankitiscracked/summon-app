import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import InboxLinkItem from "../links/InboxLinkItem";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import InboxSessionItem from "../sessions/InboxSessionItem";

export default function InboxTab() {
  const auth = useAuth();
  const idToken = auth.user.getIdToken(true);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "inbox",
    async () => {
      const response = await axios.get(`${url}/inbox?offset=0&count=25`, {
        headers: { idToken: idToken },
      });
      return response.data;
    },
    {
      enabled: !!idToken,
    }
  );

  if (isLoading) {
    return <LoadingMessage message="Summoning the inbox items" />;
  }

  if (error) {
    return <ErrorMessage message="Couldn't summon the inbox items" />;
  }

  return (
    <>
      {data && data.length > 0 ? (
        <div className="mt-8 flex flex-col divide-y">
          {data.map((inboxItem) =>
            inboxItem.itemType === "LINK" ? (
              <InboxLinkItem inboxItem={inboxItem} key={inboxItem.itemId} />
            ) : (
              <InboxSessionItem inboxItem={inboxItem} key={inboxItem.itemId} />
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
