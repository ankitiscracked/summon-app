import { ErrorBoundary } from "react-error-boundary";
import { LINK } from "../../utils/constants";
import { useApiQuery } from "../../utils/renderUtils";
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
    return <LoadingMessage itemTitle="Inbox" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Inbox" />;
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
          <div className="flex h-96 flex-col items-center justify-center">
            <p className="flex-none rounded-md bg-green-50 p-2 text-sm text-green-700">
              Aah! You haven&apost put anything in the inbox yet 🌱.
            </p>
            <p className="mt-4 text-xs font-semibold text-gray-400">
              You can put things here to revisit them later.
            </p>
          </div>
        )}
      </ErrorBoundary>
    </>
  );
}
