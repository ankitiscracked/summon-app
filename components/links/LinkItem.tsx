import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon } from "@radix-ui/react-icons";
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
    <div className={`group flex space-x-4 py-${padding} px-4 hover:bg-gray-50`}>
      <div
        className={`${
          viewType !== CARD_VIEW ? "flex flex-1 items-center" : "flex-1"
        } `}
      >
        <div className="flex items-center space-x-4">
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
          {viewType !== CARD_VIEW ? (
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              onClick={logLinkOpenAction}
            >
              <p className="flex items-center text-sm text-gray-900">
                {link.title ?? link.metadata?.title}
              </p>
            </a>
          ) : (
            <p className="text-sm text-gray-900">
              {link.title ?? link.metadata?.title}
            </p>
          )}
        </div>

        {viewType === CARD_VIEW && (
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
                viewContext === "LINKS_TAB"
                  ? "flex-row items-center space-x-2"
                  : "flex-col space-y-2"
              } pt-2`}
            >
              {link.topic && (
                <p className="text-xs">
                  In:{" "}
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
                  <p className="text-xs">Under:</p>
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
          </>
        )}
      </div>
      <div className="relative flex flex-col items-center justify-between space-y-2">
        <ItemDropdownMenu
          itemId={parentId ?? link.id}
          itemType="LINK"
          viewContext={viewContext}
        ></ItemDropdownMenu>
        {/* <button
          onClick={() => setEditedLink(link)}
          className="invisible group-hover:visible"
        >
          <PencilSquareIcon className="h-3.5 w-3.5" />
        </button> */}

        <DeleteItemAlert
          itemId={link.id}
          itemType={LINK}
          queryKey={queryKeys.HOMEPAGE_LINKS}
          offsets={{ right: "right-0", bottom: "bottom-0" }}
        />
      </div>
    </div>
  );
}
