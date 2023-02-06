import { Combobox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";

export default function CommandResults({ commandResults }) {
  return (
    <div className="flex flex-col">
      <Combobox.Options
        static
        className="max-h-96 overflow-y-auto scroll-smooth py-4 text-sm"
      >
        {commandResults &&
          commandResults.links &&
          commandResults.links.map((link) => {
            return (
              <Combobox.Option value={link} key={link.id}>
                {({ active, selected }) => (
                  <div
                    className={`rounded-md px-4 py-2 ${
                      active ? "bg-slate-200" : "bg-white"
                    }`}
                  >
                    <div className="justify-between">
                      <p className="font-sm">{link.title}</p>
                      <a className="font-mono text-xs">{link.url}</a>
                    </div>
                    {selected && <CheckIcon />}
                  </div>
                )}
              </Combobox.Option>
            );
          })}
        {commandResults &&
          commandResults.links &&
          commandResults.sessions.map((session) => {
            return (
              <Combobox.Option value={session} key={session.id}>
                {({ active }) => (
                  <div
                    className={`rounded-md px-4 py-2 ${
                      active ? "bg-slate-200" : "bg-white"
                    }`}
                  >
                    <div className="font-normal">{session.title}</div>
                    <div className="font-mono text-sm">
                      {session.lastResumedOn}
                    </div>
                  </div>
                )}
              </Combobox.Option>
            );
          })}
      </Combobox.Options>
    </div>
  );
}
