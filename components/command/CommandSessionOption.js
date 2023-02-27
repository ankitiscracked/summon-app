import { Combobox } from "@headlessui/react";
import { CheckIcon, ResumeIcon } from "@radix-ui/react-icons";

export default function CommandSessionOption({ session }) {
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
    <Combobox.Option value={session} key={session.id}>
      {({ active, selected }) => (
        <div
          className={`rounded-md px-4 py-2 ${
            active ? "bg-slate-200" : "bg-white"
          }`}
        >
          <div className="flex justify-between">
            <div className="flex flex-1 items-center space-x-2">
              <p className="font-sm">{session.title}</p>
            </div>
            <div className="flex items-center space-x-4">
              <button className="group rounded-lg border border-blue-200 p-1 hover:bg-blue-500 ">
                <ResumeIcon
                  onClick={() => resumeSession(session)}
                  className="text-blue-500 group-hover:text-white"
                />
              </button>
              {selected && <CheckIcon />}
            </div>
          </div>
        </div>
      )}
    </Combobox.Option>
  );
}
