import { ResumeIcon } from "@radix-ui/react-icons";
import { useContext, useEffect, useState } from "react";
import LoadingSpinner from "../messages/LoadingSpinner";
import ItemDropdownMenu from "../common/ItemDropdownMenu";
import { ExpandedViewContext } from "../../utils/contexts";

export default function RecentSessions({ sessions, heading }) {
  const expandedView = useContext(ExpandedViewContext);
  const [isSessionResuming, setIsSessionResuming] = useState(false);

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

    return () => window.removeEventListener("message", onResumeSessionResponse);
  });

  function resumeSession(session) {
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
    <>
      {sessions.data ? (
        <div className="p-2">
          <p className="text-md font-semibold">{heading}</p>
          <div className="flex flex-col divide-y">
            {sessions.data.map((session) => (
              // <div className="flex items-center">
              <div className="flex flex-col space-y-3 py-4" key={session.id}>
                <div className="flex flex-row items-center justify-between">
                  <p className="text-sm font-semibold">{session.title}</p>
                  <p className="font-mono text-xs">
                    Last resumed on: {session.lastOpenedOn}
                  </p>
                </div>

                {expandedView && session.tabGroups && (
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

                {expandedView && session.linkBundles.length > 0 && (
                  <div>
                    <p className="text-xs">Link Bundles</p>
                    <div className="mt-1 space-x-2">
                      {session.linkBundles.map((linkBundle) => (
                        <span
                          className="rounded-sm border bg-slate-100 p-0.5 text-xs"
                          key={linkBundle.id}
                        >
                          {linkBundle.hostName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {expandedView && session.miscLinks && (
                  <p className="font-mono text-xs italic">
                    and {session.miscLinks.length} other links
                  </p>
                )}
                <div className="mt-4 flex justify-end space-x-8">
                  <button
                    className="w-20 rounded-md border bg-blue-200 py-0.5 text-xs text-blue-800"
                    onClick={(e) => resumeSession(session)}
                  >
                    Resume <ResumeIcon className="inline-block"></ResumeIcon>
                  </button>
                  <LoadingSpinner visible={isSessionResuming} />
                  <div className="flex items-center">
                    <ItemDropdownMenu
                      side="top"
                      itemId={session.id}
                      itemType="SESSION"
                    ></ItemDropdownMenu>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center">
          <p>{sessions.error.message}</p>
        </div>
      )}
    </>
  );
}
