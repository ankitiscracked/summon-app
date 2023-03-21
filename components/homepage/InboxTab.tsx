import { ErrorBoundary } from "react-error-boundary";
import { LINK } from "../../utils/constants";
import { useApiQuery } from "../../utils/hooks";
import { InboxItem } from "../../utils/types";
import Fallback from "../common/Fallback";
import InboxLinkItem from "../links/InboxLinkItem";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import InboxSessionItem from "../sessions/InboxSessionItem";

export default function InboxTab() {
  const { isLoading, error, data } = useApiQuery<Array<InboxItem>>(
    "inbox",
    "/inbox?offset=0&count=25"
  );

  if (isLoading) {
    return <LoadingMessage message="Summoning the inbox items" />;
  }

  if (error) {
    return <ErrorMessage message="Couldn't summon the inbox items" />;
  }

  return (
    <>
      <ErrorBoundary FallbackComponent={Fallback}>
        {data && data.length > 0 ? (
          <div className="mt-8 flex flex-col divide-y">
            {data.map((inboxItem) =>
              inboxItem.itemType === LINK ? (
                <InboxLinkItem inboxItem={inboxItem} key={inboxItem.id} />
              ) : (
                <InboxSessionItem inboxItem={inboxItem} key={inboxItem.id} />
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
      </ErrorBoundary>
    </>
  );
}
