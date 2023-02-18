import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { useContext, useState } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";

export default function RecentLinks({ links, heading }) {
  const expandedView = useContext(ExpandedViewContext);

  const [checkedLinkIds, setCheckedLinkIds] = useState([]);

  function toggleLinkChecked(linkId) {
    if (checkedLinkIds.includes(linkId)) {
      setCheckedLinkIds(checkedLinkIds.filter((id) => id != linkId));
    } else {
      setCheckedLinkIds([...checkedLinkIds, linkId]);
    }
  }

  return (
    <>
      {links.data ? (
        <div>
          <p className="text-base font-bold text-gray-700">{heading}</p>
          <div className="mt-6 flex flex-col divide-y">
            {links.data.map((link) => (
              <div className="flex space-x-4 py-1" key={link.id}>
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
                  <div className="flex items-center space-x-2">
                    <Favicon linkUrl={link.url} />
                    <p className="text-sm font-normal text-gray-900">
                      {link.title}
                    </p>
                  </div>

                  {expandedView && (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="m-0 font-mono text-xs text-gray-600"
                    >
                      {link.url}
                    </a>
                  )}
                </div>
                <div className="flex items-center">
                  <ItemDropdownMenu
                    itemId={link.id}
                    itemType="LINK"
                  ></ItemDropdownMenu>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <p>{links.error.message}</p>
        </div>
      )}
    </>
  );
}
