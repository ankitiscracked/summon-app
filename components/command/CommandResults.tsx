import { Combobox } from "@headlessui/react";
import CommandLinkOption from "./CommandLinkOption";
import CommandSessionOption from "./CommandSessionOption";
import CommandTagOption from "./CommandTagOption";
import CommandTopicOption from "./CommandTopicOption";
import CommandLinkMixOption from "./CommandLinkMixOption";
import { FuzzyMultiSearchResult } from "../../utils/types/apiTypes";
import CommandStreamOption from "./CommandStreamOption";

export default function CommandResults({
  commandResults,
}: {
  commandResults: FuzzyMultiSearchResult;
}) {
  return (
    <div className="flex flex-col">
      <Combobox.Options
        static
        className="max-h-[500px] overflow-y-auto scroll-smooth py-4 text-sm"
      >
        {commandResults.links &&
          commandResults.links.map((link) => (
            <CommandLinkOption link={link} key={link.id} />
          ))}

        {commandResults.sessions &&
          commandResults.sessions.map((session) => (
            <CommandSessionOption session={session} key={session.id} />
          ))}

        {commandResults.tags &&
          commandResults.tags.map((tag) => (
            <CommandTagOption tag={tag} key={tag.id} />
          ))}

        {commandResults.topics &&
          commandResults.topics.map((topic) => (
            <CommandTopicOption topic={topic} key={topic.id} />
          ))}

        {commandResults.linkMixes &&
          commandResults.linkMixes.map((linkMix) => (
            <CommandLinkMixOption linkMix={linkMix} key={linkMix.id} />
          ))}

        {commandResults.streams &&
          commandResults.streams.map((stream) => (
            <CommandStreamOption stream={stream} key={stream.id} />
          ))}
      </Combobox.Options>
    </div>
  );
}
