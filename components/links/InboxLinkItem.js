import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { INBOX_CONTEXT } from "../../utils/constants";
import { ExpandedViewContext } from "../../utils/contexts";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";

export default function InboxLinkItem({ inboxItem }) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <div className={`group flex space-x-4 py-3 hover:bg-gray-50`}>
      <div className="flex items-center group-hover:visible">
        <Checkbox.Root
          onCheckedChange={() => toggleLinkChecked(inboxItem.item.id)}
          className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
        >
          <Checkbox.Indicator>
            <CheckIcon />
          </Checkbox.Indicator>
        </Checkbox.Root>
      </div>
      <div className="flex-1">
        <div className="flex items-center space-x-2">
          <Favicon linkUrl={inboxItem.item.url} />
          <p
            className={`text-sm ${
              inboxItem.unread ? "font-bold" : "font-normal"
            } text-gray-800`}
          >
            {inboxItem.item.title}
          </p>
        </div>

        {expandedView && (
          <a
            href={inboxItem.item.url}
            target="_blank"
            rel="noreferrer"
            className={`m-0 overflow-hidden text-clip text-xs text-gray-600 ${
              inboxItem.unread ? "font-bold" : "font-normal"
            }`}
          >
            {inboxItem.item.url}
          </a>
        )}
      </div>
      <div className="flex items-center">
        <ItemDropdownMenu
          itemId={inboxItem.id}
          itemType="LINK"
          context={INBOX_CONTEXT}
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
