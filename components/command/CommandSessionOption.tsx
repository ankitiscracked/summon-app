import { Combobox } from "@headlessui/react";
import { ResumeIcon } from "@radix-ui/react-icons";
import { useEffect, useState } from "react";
import SessionResumingMessage from "../sessions/SessionResumingMessage";
import { createPortal } from "react-dom";
import { Session } from "../../utils/types/sessionTypes";

export default function CommandSessionOption({
  session,
}: {
  session: Session;
}) {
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

    return () => {
      window.removeEventListener("message", onResumeSessionResponse);
    };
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
      <Combobox.Option value={session} key={session.id}>
        {({ active }) => (
          <div
            className={`rounded-md px-4 py-2 ${
              active ? "bg-orange-100" : "bg-white"
            }`}
          >
            <div className="flex justify-between">
              <div className="flex flex-1 items-center space-x-2">
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-full border group-hover:hidden"
                  style={{
                    backgroundColor: session.bgColor,
                    color: session.fgColor,
                  }}
                >
                  <p>{session.title.split(" ")[0].charAt(0)}</p>
                </div>
                <p
                  className={`font-sm ${
                    active ? "font-semibold text-amber-900" : ""
                  }`}
                >
                  {session.title}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <button className="group rounded-lg border border-blue-200 p-1 hover:bg-blue-500 ">
                  <ResumeIcon
                    onClick={() => resumeSession(session)}
                    className="text-blue-500 group-hover:text-white"
                  />
                </button>
              </div>
            </div>
          </div>
        )}
      </Combobox.Option>
      {isSessionResuming &&
        createPortal(<SessionResumingMessage />, document.body)}
    </>
  );
}
