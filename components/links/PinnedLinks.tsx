import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { useContext, useState } from "react";

import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { PinItem } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";
import {
  IsItemSelected,
  SelectItemsAction,
} from "../../utils/types/userActionTypes";
import LinkItem from "./LinkItem";

export default function PinnedLinks({
  pinned,
  setSelectedItems,
  isSelected,
}: {
  pinned: PinItem[];
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Links</p>
      </div>
      <div className="grid grid-cols-3 gap-x-8 gap-y-4">
        {pinned &&
          pinned.map((pin) => (
            <LinkItem
              link={pin.item as Link}
              padding={2}
              key={pin.id}
              parentId={pin.id}
              viewContext="LINKS_TAB"
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              setEditedLink={setEditedLink}
              viewType={userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW]}
            />
          ))}
      </div>
    </>
  );
}
