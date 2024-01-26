import { useContext, useState } from "react";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { Link } from "../../utils/types/linkTypes";
import LinkItem from "./LinkItem";

export default function TimeGroupedLinks({
  links,
  heading,
}: {
  links: Link[];
  heading: string;
}) {
  const [editedLink, setEditedLink] = useState<Link>();
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <>
      {links && (
        <div>
          <span className="font-semibold text-gray-700">{heading}</span>
          <div className="mt-1 flex flex-col divide-y lg:mt-4">
            {links.map((link) => (
              <LinkItem
                link={link}
                padding={3}
                key={link.id}
                viewContext="LINKS_TAB"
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
