import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import { Dispatch, SetStateAction, useContext, useState } from "react";
import { CARD_VIEW, HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";
import { InboxItem } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";

export default function InboxLinkItem({
  inboxItem,
  setSelectedItems,
  isSelected,
}: {
  inboxItem: InboxItem;
  setSelectedItems: Dispatch<SetStateAction<InboxItem[]>>;
  isSelected: (item: InboxItem) => boolean;
}) {
  const userPreferences = useContext(UserPreferenceContext);

  const link = inboxItem.item as Link;
  return (
    <div className={`flex space-x-4 py-3 px-4 hover:bg-gray-50`}>
      <div className="group flex-1">
        <div className="flex items-center space-x-4">
          <div>
            <div
              className={`${
                isSelected(inboxItem) ? "block" : "hidden group-hover:block"
              }`}
            >
              <Checkbox.Root
                checked={isSelected(inboxItem)}
                onCheckedChange={() => {
                  if (!isSelected(inboxItem)) {
                    setSelectedItems((items) => [...items, inboxItem]);
                  } else {
                    setSelectedItems((items) =>
                      items.filter((item) => item.id !== inboxItem.id)
                    );
                  }
                }}
                className="flex h-4 w-4 items-center justify-center rounded-sm border-2 border-gray-600"
              >
                <Checkbox.Indicator>
                  <CheckIcon />
                </Checkbox.Indicator>
              </Checkbox.Root>
            </div>
            <div
              className={`${
                isSelected(inboxItem) ? "hidden" : "h-4 w-4 group-hover:hidden"
              }`}
            >
              <Favicon link={link} />
            </div>
          </div>
          {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW ? (
            <a href={link.url} target="_blank" rel="noreferrer">
              <p
                className={`${
                  inboxItem.unread ? "font-bold" : "font-normal"
                } text-sm text-gray-800`}
              >
                {link.title}
              </p>
            </a>
          ) : (
            <p
              className={`${
                inboxItem.unread ? "font-bold" : "font-normal"
              } text-sm text-gray-800`}
            >
              {link.title}
            </p>
          )}
        </div>

        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] === CARD_VIEW && (
            <>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className={`m-0 overflow-hidden text-clip text-xs text-gray-600 ${
                  inboxItem.unread ? "font-semibold" : "font-normal"
                }`}
              >
                {link.url}
              </a>
              <div className={`flex flex-row items-center space-x-2 pt-2`}>
                {link.topic && (
                  <p
                    className={`${
                      inboxItem.unread ? "font-semibold" : "font-normal"
                    } text-xs`}
                  >
                    In:{" "}
                    <span
                      className="ml-2 rounded-sm px-1 text-xs"
                      style={{
                        backgroundColor: link.topic.bgColor,
                        color: link.topic.fgColor,
                      }}
                    >
                      {link.topic.name}
                    </span>
                  </p>
                )}
                {link.tags && (
                  <div className="flex space-x-2 text-xs">
                    <p
                      className={`${
                        inboxItem.unread ? "font-semibold" : "font-normal"
                      } text-xs`}
                    >
                      Under:
                    </p>
                    <div className="flex space-x-1">
                      {link.tags.map((tag, i) => (
                        <span
                          className={`${
                            inboxItem.unread ? "font-semibold" : "font-normal"
                          } rounded-sm px-1 text-xs`}
                          style={{
                            backgroundColor: tag.bgColor,
                            color: tag.fgColor,
                          }}
                          key={i}
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
      </div>
      <div className="flex items-center">
        <ItemDropdownMenu
          itemId={inboxItem.id}
          itemType="LINK"
          viewContext="INBOX_TAB"
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
