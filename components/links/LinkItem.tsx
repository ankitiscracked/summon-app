import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, TrashIcon } from "@radix-ui/react-icons";
import axios from "axios";
import Link from "next/link";
import { useContext } from "react";
import {
  CARD_VIEW,
  LINK,
  SUMMON_API_BASE,
  queryKeys,
} from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { LinkItemData } from "../../utils/types/linkTypes";
import { ItemAction } from "../../utils/types/userActionTypes";
import { useAuth } from "../../utils/useAuth";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import DeleteItemAlert from "../streams/DeleteItemAlert";
import Favicon from "./Favicon";

export default function LinkItem({
  link,
  padding,
  parentId,
  viewContext,
  setEditedLink,
  viewType,
  setLinkForNotes,
}: LinkItemData) {
  const { user } = useAuth();
  const { setSelectedItemsAction, isItemSelected } =
    useContext(CommonActionsContext);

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
    <div
      className={`group flex space-x-4 lg:py-${padding} hover:bg-gray-50 lg:px-4`}
    >
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        className="flex flex-1 items-center space-x-4 p-2 lg:py-4"
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.getAttribute("role") === "checkbox") {
            e.preventDefault();
          }
        }}
      >
        {/* checkbox and link icon */}
        <div>
          <div
            className={`${
              isItemSelected(link) ? "block" : "hidden group-hover:block"
            }`}
          >
            <Checkbox.Root
              checked={isItemSelected(link)}
              onCheckedChange={(checked) => {
                if (checked) {
                  setSelectedItemsAction((items) => [...items, link]);
                } else {
                  setSelectedItemsAction((items) =>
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
              isItemSelected(link) ? "hidden" : "h-4 w-4 group-hover:hidden"
            }`}
          >
            <Favicon link={link} />
          </div>
        </div>

        {/* link title and url */}

        <div className="flex flex-col space-y-1">
          <a
            href={link.url}
            target="_blank"
            rel="noreferrer"
            className="flex flex-col justify-center space-y-1"
          >
            <span className="block break-words text-xs text-gray-800">
              {link.title ?? link.metadata?.title}
            </span>
            {viewType === CARD_VIEW && (
              <span className="block break-all text-[11px] text-gray-500">
                {link.url}
              </span>
            )}
          </a>

          {viewType === CARD_VIEW && (
            <div className="flex items-center space-x-8">
              {link.topic && (
                <p className="text-xs">
                  Topic:{" "}
                  <Link
                    className="ml-2 rounded-sm px-1 text-xs"
                    style={{
                      backgroundColor: link.topic.bgColor,
                      color: link.topic.fgColor,
                    }}
                    href={`/search?filter=${encodeURIComponent(
                      JSON.stringify({
                        type: "Topic",
                        value: { title: `${link.topic.name}` },
                      })
                    )}`}
                  >
                    {link.topic.name}
                  </Link>
                </p>
              )}

              {link.tags && (
                <div className="flex space-x-2 text-xs">
                  <p className="text-xs">Tags:</p>
                  <div className="flex space-x-1">
                    {link.tags.map((tag, i) => (
                      <Link
                        className="rounded-sm px-1 text-xs"
                        style={{
                          backgroundColor: tag.bgColor,
                          color: tag.fgColor,
                        }}
                        key={i}
                        href={`/search?filter=${encodeURIComponent(
                          JSON.stringify({
                            type: "Tag",
                            value: { title: `${tag.name}` },
                          })
                        )}`}
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </a>

      {/* user actions */}
      <div className="relative flex items-center justify-between space-x-4 lg:space-x-8">
        <DeleteItemAlert
          itemId={link.id}
          itemType={LINK}
          queryKey={queryKeys.HOMEPAGE_LINKS}
          offsets={{ right: "right-0", bottom: "bottom-0" }}
          trigger={
            <button
              onClick={(e) => {
                e.stopPropagation();
              }}
              className="hidden group-hover:block"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          }
        />

        <ItemDropdownMenu
          itemId={parentId ?? link.id}
          itemType="LINK"
          viewContext={viewContext}
        ></ItemDropdownMenu>
      </div>
    </div>
  );
}
