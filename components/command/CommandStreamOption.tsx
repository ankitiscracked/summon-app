import { Combobox } from "@headlessui/react";
import { Stream } from "../../utils/types/streamTypes";
import { RssIcon } from "@heroicons/react/24/outline";

export default function CommandStreamOption({ stream }: { stream: Stream }) {
  return (
    <Combobox.Option value={stream} key={stream.id}>
      {({ active }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-orange-100" : "bg-white"
          }`}
        >
          <div className="flex items-center justify-between space-x-4">
            <RssIcon className="h-4 w-4" />
            <div className="flex flex-1 items-center space-x-8">
              <p
                className={`font-sm ${
                  active ? "font-semibold text-amber-900" : ""
                }`}
              >
                {stream.title}
              </p>
            </div>
            <span className="rounded-sm border border-amber-900/25 bg-orange-50 px-2 text-[10px] font-semibold text-amber-900">
              STREAM
            </span>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
