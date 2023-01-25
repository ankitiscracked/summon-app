import { ResumeIcon } from "@radix-ui/react-icons";

export default function RecentSessionsList({ sessions, heading }) {
  function resumeSession(session) {
    window.postMessage(
      {
        type: "SUMMON_MESSAGE",
        payload: { type: "RESUME_SESSION", session: session },
      },
      "*"
    );
  }

  return (
    <div>
      <p className="text-md font-semibold">{heading}</p>
      <div className="flex flex-col divide-y">
        {sessions.map((session) => (
          <div className="flex flex-col py-4">
            <div className="flex flex-row items-center justify-between">
              <p className="text-sm font-semibold">{session.title}</p>
              <p className="font-mono text-xs">
                Last resumed on: {session.lastOpenedOn}
              </p>
            </div>

            {session.tabGroups && (
              <div>
                <p className="text-sm">Tab Groups</p>
                <div className="space-x-2">
                  {session.tabGroups.map((tabGroup) => (
                    <span className="rounded-sm border bg-slate-100 p-0.5 text-xs">
                      {tabGroup.title}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {session.linkBundles.length > 0 && (
              <div>
                <p className="text-sm">Link Bundles</p>
                <div className="mt-1 space-x-2">
                  {session.linkBundles.map((linkBundle) => (
                    <span className="rounded-sm border bg-slate-100 p-0.5 text-xs">
                      {linkBundle.hostName}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {session.miscLinks && (
              <p className="font-mono text-xs italic">
                and {session.miscLinks.length} other links
              </p>
            )}
            <div className="flex justify-center">
              <button
                className="w-20 rounded-md border bg-blue-200 py-0.5 text-xs"
                onClick={(e) => resumeSession(session)}
              >
                Resume <ResumeIcon className="inline-block"></ResumeIcon>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
