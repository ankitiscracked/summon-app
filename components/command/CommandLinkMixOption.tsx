import { Combobox } from "@headlessui/react";
import { MusicalNoteIcon } from "@heroicons/react/24/outline";
import { LinkMix } from "../../utils/types/linkTypes";

export default function CommandLinkMixOption({
  linkMix,
}: {
  linkMix: LinkMix;
}) {
  return (
    <Combobox.Option value={linkMix} key={linkMix.id}>
      {({ active }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-gray-200" : "bg-white"
          }`}
        >
          <div className="flex items-center space-x-2">
            <MusicalNoteIcon className="h-4 w-4" />
            <div className="flex flex-1 items-center space-x-8">
              <p className="font-normal">{linkMix.title}</p>
            </div>
            <span className="rounded-sm bg-gray-50 py-1 px-2 text-[11px] text-gray-700">
              LINK MIX
            </span>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
