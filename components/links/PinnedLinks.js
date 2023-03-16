import { DrawingPinFilledIcon } from "@radix-ui/react-icons";
import { LINKS_CONTEXT } from "../../utils/constants";
import LinkItem from "./LinkItem";

export default function PinnedLinks({ pinned }) {
  return (
    <>
      <div className="flex items-center space-x-3">
        <DrawingPinFilledIcon />
        <p className="text-md font-semibold">Pinned Links</p>
      </div>
      <div className="grid grid-cols-3 gap-x-8 gap-y-4">
        {pinned &&
          pinned.map((pin, index) => (
            <LinkItem
              link={pin.item}
              itemPadding={2}
              key={index}
              parentItemId={pin.id}
              context={LINKS_CONTEXT}
            />
          ))}
      </div>
    </>
  );
}
