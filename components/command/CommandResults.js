import { Combobox } from "@headlessui/react";
import { useEffect } from "react";
import CommandLinkOption from "./CommandLinkOption";
import CommandSessionOption from "./CommandSessionOption";
import CommandTagOption from "./CommandTagOption";
import CommandTopicOption from "./CommandTopicOption";

export default function CommandResults({
  commandResults,
  activeOption,
  setActiveOpt,
}) {
  useEffect(() => {
    setActiveOpt(activeOption);
  });

  return (
    <div className="flex flex-col">
      <Combobox.Options
        static
        className="max-h-96 overflow-y-auto scroll-smooth py-4 text-sm"
      >
        {commandResults.links &&
          commandResults.links.map((link) => <CommandLinkOption link={link} />)}

        {commandResults.sessions &&
          commandResults.sessions.map((session) => (
            <CommandSessionOption session={session} />
          ))}

        {commandResults.tags &&
          commandResults.tags.map((tag) => <CommandTagOption tag={tag} />)}

        {commandResults.topics &&
          commandResults.topics.map((topic) => (
            <CommandTopicOption topic={topic} />
          ))}
      </Combobox.Options>
    </div>
  );
}
