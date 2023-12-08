import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/renderUtils";
import Fallback from "../common/Fallback";
import ItemsActionBar from "../common/ItemsActionBar";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import PinnedSessions from "../sessions/PinnedSession";
import TimeGroupedSessions from "../sessions/TimeGroupedSessions";
import { LinkOrSessionArray } from "../../utils/types/commonTypes";
import { Session, Sessions } from "../../utils/types/sessionTypes";
import { Link } from "../../utils/types/linkTypes";

export default function SessionsTab() {
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  const { isLoading, error, data } = useApiQuery<Sessions>(
    ["sessions", "homepage"],
    "/sess/homepage?count=50&offset=0"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Session" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Session" />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 flex flex-col space-y-8">
          <ErrorBoundary FallbackComponent={Fallback}>
            <PinnedSessions
              pinned={data.pinned}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
            />
          </ErrorBoundary>
          {data.timeGroupedSessions && (
            <>
              <ErrorBoundary FallbackComponent={Fallback}>
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.today}
                  heading="Today"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.yesterday}
                  heading="Yesterday"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.earlierThisWeek}
                  heading="Earlier This Week"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedSessions
                  sessions={data.timeGroupedSessions.earlierThisMonth}
                  heading="Earlier This Month"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
              </ErrorBoundary>
            </>
          )}
          {selectedItems.length > 1 && (
            <ItemsActionBar
              items={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          )}
        </div>
      )}
    </>
  );
}
