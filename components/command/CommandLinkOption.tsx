import { Combobox } from "@headlessui/react";
import Favicon from "../links/Favicon";
import { Link } from "../../utils/types/linkTypes";

export default function CommandLinkOption({ link }: { link: Link }) {
  return (
    <Combobox.Option value={link} key={link.id}>
      {({ active }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-orange-100" : "bg-white"
          }`}
        >
          <div className="flex justify-between">
            <div className="flex flex-1 items-center space-x-4">
              <div className="h-4 w-4">
                <Favicon link={link} />
              </div>
              <p
                className={`font-sm ${
                  active ? "font-semibold text-amber-900" : ""
                }`}
              >
                {link.title && link.title !== "Pinterest"
                  ? link.title
                  : link.metadata?.title}
              </p>
            </div>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
