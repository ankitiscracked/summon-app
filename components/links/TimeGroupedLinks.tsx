import { useState } from "react";
import { IsItemSelected, Link, SelectItemsAction } from "../../utils/types";
import LinkItem from "./LinkItem";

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
  return (
    <>
      {links && (
        <div>
          <p className="text-md font-semibold">{heading}</p>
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
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
}
