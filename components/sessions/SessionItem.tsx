import { PencilSquareIcon } from "@heroicons/react/24/outline";
import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, ResumeIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  CARD_VIEW,
  HOMEPAGE_ITEM_VIEW,
  SESSION,
  SUMMON_API_BASE,
} from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { ItemAction, SessionItemData } from "../../utils/types";
import { useAuth } from "../../utils/useAuth";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import LoadingSpinner from "../messages/LoadingSpinner";

export default function SessionItem({
  session,
  padding,
  parentId,
  viewContext,
  setSelectedItems,
  isSelected,
  setEditedSession,
}: SessionItemData) {
  const [isSessionResuming, setIsSessionResuming] = useState(false);
  const [progress, setProgress] = useState(0);
  const userPreferences = useContext(UserPreferenceContext);
  const { user } = useAuth();

  useEffect(() => {
    const timer = setTimeout(
      () => setProgress((progress) => progress + 10),
      50
    );
    return () => clearTimeout(timer);
  }, [progress]);

  useEffect(() => {
    let timer;
    function onResumeSessionResponse(event) {
      if (
        event.data.type === "SUMMON_RESPONSE" &&
        event.data.status === "SUCCESS"
      ) {
        console.log("session resumed successfully");
        timer = setTimeout(() => setProgress(100), 2000);
        setIsSessionResuming(false);
      }
    }
    window.addEventListener("message", onResumeSessionResponse);

    return () => {
      window.removeEventListener("message", onResumeSessionResponse);
      clearTimeout(timer);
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
    <div className={`group flex hover:bg-gray-50 py-${padding} space-x-4 px-2`}>
      <div className="flex-1">
        <div className="flex flex-1 justify-between">
          <div className={`flex items-center space-x-4`}>
            <div className="flex h-8 w-8 items-center justify-center">
              <div
                className={`${
                  isSelected(session) ? "block" : "hidden group-hover:block"
                }`}
              >
                <Checkbox.Root
                  checked={isSelected(session)}
                  onCheckedChange={() => {
                    if (!isSelected(session)) {
                      setSelectedItems((items) => [...items, session]);
                    } else {
                      setSelectedItems((items) =>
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
                  isSelected(session)
                    ? "hidden"
                    : "flex h-8 w-8 items-center justify-center rounded-full group-hover:hidden"
                }`}
                style={{
                  backgroundColor: session.bgColor,
                  color: session.fgColor,
                }}
              >
                <p>{session.title.split(" ")[0].charAt(0)}</p>
              </div>
            </div>
            <p className="flex items-center text-sm">{session.title}</p>
          </div>

          <div className="flex items-center space-x-4">
            <button className="group/resume rounded-lg border border-blue-200 p-1 hover:bg-blue-500 ">
              <ResumeIcon
                onClick={() => resumeSession()}
                className="text-blue-500 group-hover/resume:text-white"
              />
            </button>
          </div>
        </div>

        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] === CARD_VIEW && (
            <div
              className={`flex ${
                viewContext === "SESSION"
                  ? "flex-row items-center space-x-2"
                  : "flex-col space-y-2"
              } pt-2`}
            >
              {session.tabGroups && (
                <div className="flex items-center space-x-2">
                  <p className="text-xs font-semibold">Tab Groups:</p>
                  <div className="flex space-x-1">
                    {session.tabGroups.map((tabGroup) => (
                      <span
                        className="rounded-sm bg-slate-100 px-1 font-mono text-xs"
                        key={tabGroup.id}
                      >
                        {tabGroup.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {session.linkBundles && (
                <div className="flex items-center space-x-2">
                  <p className="text-xs font-semibold">Link Bundles</p>
                  <div className="flex space-x-1">
                    {session.linkBundles.map((linkBundle) => (
                      <span
                        className="rounded-sm border bg-slate-100 px-1 font-mono text-xs"
                        key={linkBundle.hostname}
                      >
                        {linkBundle.hostname}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {session.miscLinks && (
                <p className="text-xs">
                  {session.miscLinks.length} other links
                </p>
              )}

              {session.tags && (
                <div className="flex space-x-2 text-xs">
                  <p className="text-xs font-semibold">Under:</p>
                  <div className="flex space-x-1">
                    {session.tags.map((tag, i) => (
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
          )}
      </div>
      <div className="flex flex-col items-center justify-between space-y-2">
        <ItemDropdownMenu
          renderDirection="left"
          itemId={parentId ?? session.id}
          itemType="SESSION"
          viewContext={viewContext}
        ></ItemDropdownMenu>
        <button
          onClick={() => setEditedSession(session)}
          className="invisible group-hover:visible"
        >
          <PencilSquareIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      {isSessionResuming &&
        createPortal(
          <div
            className="fixed bottom-0 right-0 mb-4 mr-16 flex 
          justify-between space-x-4 rounded-md bg-blue-50 p-2 font-sans shadow-md"
          >
            <p className="font-semibold text-blue-700">Resuming session...</p>
            <LoadingSpinner display={true} />
          </div>,
          document.body
        )}
    </div>
  );
}
