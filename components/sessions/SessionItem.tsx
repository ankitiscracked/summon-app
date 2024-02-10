import * as Checkbox from "@radix-ui/react-checkbox";
import * as HoverCard from "@radix-ui/react-hover-card";
import { CheckIcon, ResumeIcon, TrashIcon } from "@radix-ui/react-icons";
import axios from "axios";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  CARD_VIEW,
  SESSION,
  SUMMON_API_BASE,
  queryKeys,
} from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { SessionItemData } from "../../utils/types/sessionTypes";
import { ItemAction } from "../../utils/types/userActionTypes";
import { useAuth } from "../../utils/useAuth";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import DeleteItemAlert from "../streams/DeleteItemAlert";
import LinkBundleDialog from "./LinkBundleDialog";
import SessionResumingMessage from "./SessionResumingMessage";
import TabGroupsDialog from "./TagGroupsDialog";
import SessionItemHover from "./common/SessionItemHover";

export default function SessionItem({
  session,
  padding,
  parentId,
  viewContext,
  setEditedSession,
  viewType,
}: SessionItemData) {
  const [isSessionResuming, setIsSessionResuming] = useState(false);
  const { user } = useAuth();
  const { setSelectedItemsAction, isItemSelected } =
    useContext(CommonActionsContext);

  useEffect(() => {
    function onResumeSessionResponse(event) {
      if (
        event.data.type === "SUMMON_RESPONSE" &&
        event.data.status === "SUCCESS"
      ) {
        setIsSessionResuming(false);
      }
    }
    window.addEventListener("message", onResumeSessionResponse);

    return () => {
      window.removeEventListener("message", onResumeSessionResponse);
    };
  });

  async function logSessionResumeAction() {
    const itemActionPayload: ItemAction = {
      itemId: session.id,
      itemType: SESSION,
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

  function resumeSession() {
    setIsSessionResuming(true);
    window.postMessage(
      {
        type: "SUMMON_MESSAGE",
        payload: { type: "RESUME_SESSION", session: session },
      },
      "*"
    );
    logSessionResumeAction();
  }

  return (
    <div
      className={`group flex  hover:bg-gray-50 py-${padding} space-x-4 lg:px-4`}
    >
      <div className="flex-1">
        <div className="flex flex-1 justify-between">
          <div className={`flex items-center space-x-4`}>
            <div className="flex h-8 w-8 items-center justify-center">
              <div
                className={`${
                  isItemSelected(session) ? "block" : "hidden group-hover:block"
                }`}
              >
                <Checkbox.Root
                  checked={isItemSelected(session)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedItemsAction((items) => [...items, session]);
                    } else {
                      setSelectedItemsAction((items) =>
                        items.filter((item) => item.id !== session.id)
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
                  isItemSelected(session)
                    ? "hidden"
                    : "flex h-8 w-8 items-center justify-center rounded-full font-semibold group-hover:hidden"
                }`}
                style={{
                  backgroundColor: session.bgColor,
                  color: session.fgColor,
                }}
              >
                <p>{session.title.split(" ")[0].charAt(0)}</p>
              </div>
            </div>
            <p className="flex items-center text-sm font-semibold text-orange-800">
              {session.title}
            </p>
          </div>
        </div>

        {viewType === CARD_VIEW && (
          <div
            className={`flex ${
              viewContext === "SESSIONS_TAB"
                ? "flex-row items-center space-x-2"
                : "flex-col space-y-1 lg:space-y-4"
            } pt-2`}
          >
            {session.tabGroups && (
              <div className="flex items-center space-x-2">
                <p className="text-xs font-semibold text-gray-800">
                  Tab Groups:
                </p>
                <div className="flex space-x-2">
                  {session.tabGroups.map((tabGroup, i) => (
                    <SessionItemHover
                      item={tabGroup}
                      links={tabGroup.links}
                      key={i}
                    />
                  ))}
                  <TabGroupsDialog
                    sessionTitle={session.title}
                    tabGroups={session.tabGroups}
                  />
                </div>
              </div>
            )}

            {session.linkBundles && (
              <div className="flex items-center space-x-2">
                <p className="text-xs font-semibold">Link Bundles</p>
                <div className="flex space-x-2">
                  {session.linkBundles.map((linkBundle, i) => (
                    <SessionItemHover
                      item={linkBundle}
                      links={linkBundle.links}
                      key={i}
                    />
                  ))}
                </div>
                <LinkBundleDialog
                  sessionTitle={session.title}
                  linkBundles={session.linkBundles}
                />
              </div>
            )}

            {session.miscLinks && (
              <SessionItemHover
                item={{ title: "Misc Links" }}
                links={session.miscLinks}
                width="w-28"
                trigger={
                  <HoverCard.Trigger asChild>
                    <button className=" flex w-32 items-start rounded-md bg-amber-50 px-1 py-0.5 text-xs text-gray-700">
                      And {session.miscLinks.length} more links
                    </button>
                  </HoverCard.Trigger>
                }
              />
            )}

            {session.tags && (
              <div className="flex space-x-2 text-xs">
                <p className="text-xs font-semibold">Tagged under:</p>
                <div className="flex space-x-1">
                  {session.tags.map((tag, i) => (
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

      <div className="relative flex items-center justify-between space-x-4">
        <DeleteItemAlert
          itemId={session.id}
          itemType={SESSION}
          queryKey={queryKeys.HOMEPAGE_SESSIONS}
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
          renderDirection="left"
          itemId={parentId ?? session.id}
          itemType="SESSION"
          viewContext={viewContext}
        ></ItemDropdownMenu>

        <button className="group/resume rounded-lg border border-blue-200 p-1 hover:bg-blue-500 ">
          <ResumeIcon
            onClick={() => resumeSession()}
            className="text-blue-500 group-hover/resume:text-white"
          />
        </button>
      </div>

      {/* remove this and show a message when the extension is not installed */}
      {isSessionResuming &&
        createPortal(<SessionResumingMessage />, document.body)}
    </div>
  );
}
