import { useContext } from "react";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { Session } from "../../utils/types/sessionTypes";
import {
  IsItemSelected,
  SelectItemsAction,
} from "../../utils/types/userActionTypes";
import SessionItem from "./SessionItem";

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
        <div className="flex flex-col divide-y lg:mt-4">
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
