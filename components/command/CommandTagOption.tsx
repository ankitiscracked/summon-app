import { Combobox } from "@headlessui/react";
import { HashtagIcon } from "@heroicons/react/24/solid";
import { Tag } from "../../utils/types/commonTypes";

export default function CommandTagOption({ tag }: { tag: Tag }) {
  {
    return (
      <Combobox.Option value={tag} key={tag.id}>
        {({ active }) => (
          <div
            className={`rounded-md px-4 py-2 ${
              active ? "bg-orange-100" : "bg-white"
            }`}
          >
            <div className="flex items-center space-x-2">
              <HashtagIcon className="h-4 w-4" />
              <div className="flex flex-1 items-center space-x-8">
                <p
                  className={`font-sm ${
                    active ? "font-semibold text-amber-900" : ""
                  }`}
                >
                  {tag.title}
                </p>
              </div>
              <span className="rounded-sm border border-amber-900/25 bg-orange-50 px-2 text-[10px] font-semibold text-amber-900">
                TAG
              </span>
            </div>
          </div>
        )}
      </Combobox.Option>
    );
  }
}
