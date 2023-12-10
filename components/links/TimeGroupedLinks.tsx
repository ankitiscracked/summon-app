import { useContext, useState } from "react";
import LinkItem from "./LinkItem";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import {
  IsItemSelected,
  SelectItemsAction,
} from "../../utils/types/userActionTypes";
import { Link } from "../../utils/types/linkTypes";

export default function TimeGroupedLinks({
  links,
  heading,
  setSelectedItems,
  isSelected,
}: {
  links: Link[];
  heading: string;
  setSelectedItems?: SelectItemsAction;
  isSelected: IsItemSelected;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <>
      {links && (
        <div>
          <span className="text-md font-semibold text-gray-700">{heading}</span>
          <div className="mt-4 flex flex-col divide-y">
            {links.map((link) => (
              <LinkItem
                link={link}
                padding={3}
                key={link.id}
                viewContext="LINK"
                setSelectedItems={setSelectedItems}
                isSelected={isSelected}
                setEditedLink={setEditedLink}
                viewType={
                  userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW]
                }
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
