import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import LinkItem from "./LinkItem";

export default function PinnedLinks({ links }) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Links</p>
      </div>
      <div className="grid grid-cols-3 gap-8">
        {links && links.map((link) => <LinkItem link={link} itemPadding={2} />)}
      </div>
    </>
  );
}
