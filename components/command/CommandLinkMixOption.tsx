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
            active ? "bg-orange-100" : "bg-white"
          }`}
        >
          <div className="flex items-center space-x-4">
            <MusicalNoteIcon className="h-4 w-4" />
            <div className="flex flex-1 items-center space-x-8">
              <p
                className={`font-sm ${
                  active ? "font-semibold text-amber-900" : ""
                }`}
              >
                {linkMix.title}
              </p>
            </div>
            <span className="rounded-sm border border-amber-900/25 bg-orange-50 px-2 text-[10px] font-semibold text-amber-900">
              LINK MIX
            </span>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
