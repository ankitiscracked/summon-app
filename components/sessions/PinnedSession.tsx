import { DrawingPinFilledIcon } from "@radix-ui/react-icons";

import SessionItem from "./SessionItem";
import { useContext } from "react";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { PinItem } from "../../utils/types/commonTypes";
import {
  IsItemSelected,
  SelectItemsAction,
} from "../../utils/types/userActionTypes";
import { Session } from "../../utils/types/sessionTypes";

export default function PinnedSessions({
  pinned,
  setSelectedItems,
  isSelected,
}: {
  pinned: PinItem[];
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Sessions</p>
      </div>
      <div className="grid grid-cols-3 gap-x-8 gap-y-4">
        {pinned &&
          pinned.map((pin) => (
            <SessionItem
              session={pin.item as Session}
              padding={2}
              parentId={pin.id}
              key={pin.id}
              viewContext="SESSIONS_TAB"
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              viewType={userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW]}
            />
          ))}
      </div>
    </>
  );
}
