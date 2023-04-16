import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import {
  IsItemSelected,
  Link,
  PinItem,
  SelectItemsAction,
} from "../../utils/types";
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
              viewContext="LINK"
              setSelectedItems={setSelectedItems}
              isSelected={isSelected}
              setEditedLink={setEditedLink}
            />
          ))}
      </div>
    </>
  );
}
