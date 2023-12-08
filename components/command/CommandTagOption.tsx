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
              active ? "bg-gray-200" : "bg-white"
            }`}
          >
            <div className="flex items-center space-x-2">
              <HashtagIcon className="h-4 w-4" />
              <p className="font-normal">{tag.title}</p>
            </div>
          </div>
        )}
      </Combobox.Option>
    );
  }
}
