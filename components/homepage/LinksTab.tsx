import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/renderUtils";
import Fallback from "../common/Fallback";
import ItemsActionBar from "../common/ItemsActionBar";
import PinnedLinks from "../links/PinnedLinks";
import TimeGroupedLinks from "../links/TimeGroupedLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import { LinkOrSessionArray } from "../../utils/types/commonTypes";
import { Session } from "../../utils/types/sessionTypes";
import { Link, Links } from "../../utils/types/linkTypes";

export default function LinksTab() {
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  const { isLoading, error, data } = useApiQuery<Links>(
    ["links", "homepage"],
    "/links/homepage?count=50&offset=0"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="Link" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="Link" />;
  }

  return (
    <>
      {data && (
        <div className="mt-8 mb-32 flex flex-col space-y-8">
          <ErrorBoundary FallbackComponent={Fallback}>
            <PinnedLinks
              pinned={data.pinned}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
            />
          </ErrorBoundary>

          {data.timeGroupedLinks && (
            <>
              <ErrorBoundary FallbackComponent={Fallback}>
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.today}
                  heading="Today"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.yesterday}
                  heading="Yesterday"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.earlierThisWeek}
                  heading="Earlier This Week"
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
                <TimeGroupedLinks
                  links={data.timeGroupedLinks.earlierThisMonth}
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
