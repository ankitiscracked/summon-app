import { useContext, useState } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import ErrorOrEmpty from "../common/ErrorOrEmpty";
import LinkItem from "./LinkItem";

export default function RecentLinks({ links, heading }) {
  const expandedView = useContext(ExpandedViewContext);

  const [checkedLinkIds, setCheckedLinkIds] = useState([]);

  function toggleLinkChecked(linkId) {
    if (checkedLinkIds.includes(linkId)) {
      setCheckedLinkIds(checkedLinkIds.filter((id) => id != linkId));
    } else {
      setCheckedLinkIds([...checkedLinkIds, linkId]);
    }
  }

  return (
    <>
      {links.data && links.data.length > 0 ? (
        <div>
          <p className="text-base font-bold text-gray-700">{heading}</p>
          <div className="mt-6 flex flex-col divide-y">
            {links.data.map((link, index) => (
              <LinkItem
                link={link}
                key={index}
                expandedView={expandedView}
                itemPadding={3}
              />
            ))}
          </div>
        </div>
      ) : (
        <ErrorOrEmpty items={links} itemName="Links" />
      )}
    </>
  );
}
