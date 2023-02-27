import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import LinkItem from "./LinkItem";

export default function TimeGroupedLinks({ links, heading }) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      {links && (
        <div className="mt-4 flex flex-col divide-y">
          {links.map((link) => (
            <LinkItem link={link} itemPadding={3} key={link.id} />
          ))}
        </div>
      )}
    </div>
  );
}
