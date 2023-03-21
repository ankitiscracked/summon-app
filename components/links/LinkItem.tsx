import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import { LinkItemData } from "../../utils/types";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";

export default function LinkItem({
  link,
  padding,
  parentId,
  viewContext,
}: LinkItemData) {
  const expandedView = useContext(ExpandedViewContext);
  return (
    <div className={`group flex space-x-4 py-${padding} hover:bg-gray-50`}>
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
        {!expandedView ? (
          <a
            className="flex items-center space-x-2"
            href={link.url}
            target="_blank"
            rel="noreferrer"
          >
            <Favicon link={link} />
            <p className="text-sm font-normal text-gray-900">{link.title}</p>
          </a>
        ) : (
          <div className="flex items-center space-x-2">
            <Favicon link={link} />
            <p className="text-sm font-normal text-gray-900">{link.title}</p>
          </div>
        )}

        {expandedView && (
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="m-0 overflow-hidden text-clip text-xs text-gray-600"
          >
            {link.url}
          </a>
        )}
      </div>
      <div className="flex items-center">
        <ItemDropdownMenu
          itemId={parentId ?? link.id}
          itemType="LINK"
          viewContext={viewContext}
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
