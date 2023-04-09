import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import { InboxItem, Link } from "../../utils/types";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";

export default function InboxLinkItem({ inboxItem }: { inboxItem: InboxItem }) {
  const homepageViewType = useContext(ExpandedViewContext);
  const link = inboxItem.item as Link;
  return (
    <div className={`group flex space-x-4 py-3 hover:bg-gray-50`}>
      <div className="flex items-center group-hover:visible">
        <Checkbox.Root
          onCheckedChange={() => console.log(link.id)}
          className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
        >
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <Favicon link={link} />
          <p
            className={`text-sm ${
              inboxItem.unread ? "font-bold" : "font-normal"
            } text-gray-800`}
          >
            {link.title}
          </p>
        </div>

        {homepageViewType !== "CARD" && (
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className={`m-0 overflow-hidden text-clip text-xs text-gray-600 ${
              inboxItem.unread ? "font-bold" : "font-normal"
            }`}
          >
            {link.url}
          </a>
        )}
      </div>
      <div className="flex items-center">
        <ItemDropdownMenu
          itemId={inboxItem.id}
          itemType="LINK"
          viewContext="INBOX"
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
