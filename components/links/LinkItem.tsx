import { PencilSquareIcon } from "@heroicons/react/24/outline";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useContext } from "react";
import {
  CARD_VIEW,
  HOMEPAGE_ITEM_VIEW,
  LINK,
  SUMMON_API_BASE,
} from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { ItemAction, LinkItemData } from "../../utils/types";
import { useAuth } from "../../utils/useAuth";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import Favicon from "./Favicon";

export default function LinkItem({
  link,
  padding,
  parentId,
  viewContext,
  setSelectedItems,
  isSelected,
  setEditedLink,
}: LinkItemData) {
  const { user } = useAuth();
  const userPreferences = useContext(UserPreferenceContext);

  async function logLinkOpenAction() {
    const itemActionPayload: ItemAction = {
      itemId: link.id,
      itemType: LINK,
      actionType: "OPENED",
      appComponent: "RECENTS_TAB",
    };

    try {
      await axios.post(
        `${SUMMON_API_BASE}/analytics/actions`,
        itemActionPayload,
        {
          headers: { idToken: await user.getIdToken(true) },
        }
      );
    } catch (error) {
      console.log("Error occured while logging the item action", error);
    }
  }

  return (
    <div className={`group flex space-x-4 py-${padding} px-2 hover:bg-gray-50`}>
      <div
        className={`${
          userPreferences && userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW
            ? "flex flex-1 items-center"
            : "flex-1"
        } `}
      >
        <div className="flex items-center space-x-4">
          <div>
            <div
              className={`${
                isSelected(link) ? "block" : "hidden group-hover:block"
              }`}
            >
              <Checkbox.Root
                checked={isSelected(link)}
                onCheckedChange={(e) => {
                  if (!isSelected(link)) {
                    setSelectedItems((items) => [...items, link]);
                  } else {
                    setSelectedItems((items) =>
                      items.filter((item) => item.id !== link.id)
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
                isSelected(link) ? "hidden" : "h-4 w-4 group-hover:hidden"
              }`}
            >
              <Favicon link={link} />
            </div>
          </div>
          {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW ? (
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              onClick={logLinkOpenAction}
            >
              <p className="flex items-center text-sm text-gray-900">
                {link.title}
              </p>
            </a>
          ) : (
            <p className="text-sm text-gray-900">{link.title}</p>
          )}
        </div>

        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] === CARD_VIEW && (
            <>
              <a
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="m-0 overflow-hidden text-clip text-xs text-gray-600"
              >
                {link.url}
              </a>
              <div
                className={`flex ${
                  viewContext === "LINK"
                    ? "flex-row items-center space-x-2"
                    : "flex-col space-y-2"
                } pt-2`}
              >
                {link.topic && (
                  <p className="text-xs">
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
                    <p className="text-xs">Under:</p>
                    <div className="flex space-x-1">
                      {link.tags.map((tag, i) => (
                        <span
                          className="rounded-sm px-1 text-xs"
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
      <div className="flex flex-col items-center justify-between space-y-2">
        <ItemDropdownMenu
          itemId={parentId ?? link.id}
          itemType="LINK"
          viewContext={viewContext}
        ></ItemDropdownMenu>
        <button
          onClick={() => setEditedLink(link)}
          className="invisible group-hover:visible"
        >
          <PencilSquareIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
