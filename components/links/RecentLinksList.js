import { CheckIcon, DotsHorizontalIcon } from "@radix-ui/react-icons";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import ListDropdownMenu from "./ListDropDownMenu";
import * as Checkbox from "@radix-ui/react-checkbox";
import { useState } from "react";
import { createPortal } from "react-dom";
import BottomActionNavigation from "../common/BottomActionNavigation";

export default function RecentLinksList({ links, heading }) {
  const [checkedLinkIds, setCheckedLinkIds] = useState([]);

  function toggleLinkChecked(linkId) {
    if (checkedLinkIds.includes(linkId)) {
      setCheckedLinkIds(checkedLinkIds.filter((id) => id != linkId));
    } else {
      setCheckedLinkIds([...checkedLinkIds, linkId]);
    }
  }

  return (
    <div className="p-2">
      <p className="text-md font-semibold">{heading}</p>
      <div className="flex flex-col divide-y">
        {links.map((link) => (
          <div className="flex space-x-4" key={link.id}>
            <div className="flex items-center">
              <Checkbox.Root
                onCheckedChange={() => toggleLinkChecked(link.id)}
                className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
              >
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
            </div>
            <div className="flex-1 py-2">
              <p className="text-sm font-normal text-gray-900">{link.title}</p>
              <a
                href={link.url}
                target="_blank"
                className="m-0 font-mono text-xs text-gray-600"
              >
                {link.url}
              </a>
            </div>
            <div className="flex items-center">
              <ListDropdownMenu
                itemId={link.id}
                itemType="LINK"
              ></ListDropdownMenu>
            </div>
          </div>
        ))}
      </div>
      {checkedLinkIds.length > 1 &&
        createPortal(
          <BottomActionNavigation linkIds={checkedLinkIds} />,
          document.body
        )}
    </div>
  );
}
