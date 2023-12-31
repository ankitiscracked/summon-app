import * as Checkbox from "@radix-ui/react-checkbox";
import { CheckIcon, ResumeIcon } from "@radix-ui/react-icons";
import {
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { CARD_VIEW, HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import { UserPreferenceContext } from "../../utils/renderUtils";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import SessionResumeProgress from "./SessionResumeProgress";
import { InboxItem } from "../../utils/types/commonTypes";
import { Session } from "../../utils/types/sessionTypes";

export default function InboxSessionItem({
  inboxItem,
  setSelectedItems,
  isSelected,
}: {
  inboxItem: InboxItem;
  setSelectedItems: Dispatch<SetStateAction<InboxItem[]>>;
  isSelected: (item: InboxItem) => boolean;
}) {
  const [isSessionResuming, setIsSessionResuming] = useState(false);
  const [progress, setProgress] = useState(0);
  const userPreferences = useContext(UserPreferenceContext);

  const session = inboxItem.item as Session;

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

  function resumeSession() {
    setIsSessionResuming(true);
    window.postMessage(
      {
        type: "SUMMON_MESSAGE",
        payload: { type: "RESUME_SESSION", session: session },
      },
      "*"
    );
  }

  return (
    <div className="flex flex-col">
      <div className={`flex space-x-4 py-3`}>
        <div className="flex items-center">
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
            className="flex h-3 w-3 items-center justify-center rounded-sm border-2 border-gray-600"
          >
            <Checkbox.Indicator>
              <CheckIcon />
            </Checkbox.Indicator>
          </Checkbox.Root>
        </div>
        <div className="flex-1">
          <p
            className={`text-sm ${
              inboxItem.unread ? "font-bold" : "font-normal"
            } text-gray-800`}
          >
            {inboxItem.item.title}
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <button className="group rounded-lg border border-blue-200 p-1 hover:bg-blue-500 ">
            <ResumeIcon
              onClick={() => resumeSession()}
              className="text-blue-500 group-hover:text-white"
            />
          </button>
          <ItemDropdownMenu
            renderDirection="bottom"
            itemId={inboxItem.id}
            itemType="SESSION"
            viewContext="INBOX_TAB"
          ></ItemDropdownMenu>
        </div>
      </div>

      <div>
        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW &&
          session.tabGroups && (
            <div>
              <p className="text-xs">Tab Groups</p>
              <div className="mt-1 space-x-2">
                {session.tabGroups.map((tabGroup) => (
                  <span
                    className="rounded-sm border bg-slate-100 p-0.5 text-xs"
                    key={tabGroup.id}
                  >
                    {tabGroup.title}
                  </span>
                ))}
              </div>
            </div>
          )}

        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW &&
          session.linkBundles && (
            <div>
              <p className="text-xs">Link Bundles</p>
              <div className="mt-1 space-x-2">
                {session.linkBundles.map((linkBundle) => (
                  <span
                    className="rounded-sm border bg-slate-100 p-0.5 text-xs"
                    key={linkBundle.hostname}
                  >
                    {linkBundle.hostname}
                  </span>
                ))}
              </div>
            </div>
          )}

        {userPreferences &&
          userPreferences[HOMEPAGE_ITEM_VIEW] !== CARD_VIEW &&
          session.miscLinks && (
            <p className="font-mono text-xs italic">
              and {session.miscLinks.length} other links
            </p>
          )}
      </div>

      {isSessionResuming &&
        createPortal(
          <SessionResumeProgress progress={progress} />,
          document.body
        )}
    </div>
  );
}
