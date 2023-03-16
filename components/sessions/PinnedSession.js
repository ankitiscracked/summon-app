import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { SESSIONS_CONTEXT } from "../../utils/constants";
import SessionItem from "./SessionItem";

export default function PinnedSessions({ pinned }) {
  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Sessions</p>
      </div>
      <div className="grid grid-cols-3 gap-x-8 gap-y-4">
        {pinned &&
          pinned.map((pin, index) => (
            <SessionItem
              session={pin.item}
              itemPadding={2}
              parentItemId={pin.id}
              key={index}
              context={SESSIONS_CONTEXT}
            />
          ))}
      </div>
    </>
  );
}
