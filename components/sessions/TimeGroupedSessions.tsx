import { useContext } from "react";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { IsItemSelected, SelectItemsAction, Session } from "../../utils/types";
import SessionItem from "./SessionItem";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";

export default function TimeGroupedSessions({
  sessions,
  heading,
  setSelectedItems,
  isSelected,
}: {
  sessions: Session[];
  heading: string;
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      {sessions && (
        <div className="mt-4 flex flex-col divide-y">
          {sessions.map((session) => (
            <SessionItem
              session={session}
              padding={3}
              key={session.id}
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              viewType={userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW]}
            />
          ))}
        </div>
      )}
    </div>
  );
}
