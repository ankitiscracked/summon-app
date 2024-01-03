import { ResumeIcon } from "@radix-ui/react-icons";
import { Dispatch, SetStateAction } from "react";

export default function DialogItems({
  items,
  setCurrItem,
}: {
  items: { title?: string; hostname?: string }[];
  setCurrItem: Dispatch<SetStateAction<{ title?: string; hostname?: string }>>;
}) {
  return (
    <div className="flex flex-1 flex-col pr-2">
      {items.map((item, i) => (
        <button
          key={i}
          className="my-1 flex h-8 items-center justify-between rounded px-2 hover:bg-orange-100"
          onClick={() => setCurrItem(item)}
        >
          <span className="text-sm text-gray-700">
            {item.title ?? item.hostname}
          </span>
          <button className="group/resume rounded-lg border border-amber-900/25 p-1 hover:bg-amber-900">
            <ResumeIcon
              onClick={() => console.log("")}
              className="h-3 w-3 text-amber-900/25 group-hover/resume:text-white"
            />
          </button>
        </button>
      ))}
    </div>
  );
}
