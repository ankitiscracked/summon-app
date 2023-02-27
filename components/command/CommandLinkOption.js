import { Combobox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import Favicon from "../links/Favicon";

export default function CommandLinkOption({ link }) {
  return (
    <Combobox.Option value={link} key={link.id}>
      {({ active, selected }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-slate-200" : "bg-white"
          }`}
        >
          <div className="flex justify-between">
            <div className="flex flex-1 items-center space-x-2">
              <Favicon linkUrl={link.url} />
              <p className="font-sm">{link.title}</p>
            </div>
            <div>{selected && <CheckIcon />}</div>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
