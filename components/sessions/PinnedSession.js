import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import SessionItem from "./SessionItem";

export default function PinnedSessions({ sessions }) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Sessions</p>
      </div>
      <div className="grid grid-cols-3 gap-8">
        {sessions &&
          sessions.map((session) => (
            <SessionItem session={session} itemPadding={2} />
          ))}
      </div>
    </>
  );
}
