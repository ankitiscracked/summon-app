import * as Accordion from "@radix-ui/react-accordion";

export default function RecentTopicsList({ topics, heading }) {
  return (
    <div className="space-y-2p-2 mb-24 flex flex-col">
      <p className="text-md font-semibold">{heading}</p>
      <Accordion.Root
        type="single"
        defaultValue="item-0"
        collapsible
        className="space-y-4"
      >
        {topics.map((topic, index) => (
          <Accordion.Item value={`item-${index}`}>
            <Accordion.Trigger className="border bg-slate-200 p-1 text-sm font-semibold text-gray-900">
              {topic.title}
            </Accordion.Trigger>
            <Accordion.Content className="flex flex-col space-y-2 divide-y">
              {topic.links.map((link) => (
                <div className="py-2">
                  <p className="text-sm font-normal text-gray-800">
                    {link.title}
                  </p>
                  <a
                    href={link.url}
                    target="_blank"
                    className="font-mono text-xs text-gray-600"
                  >
                    {link.url}
                  </a>
                </div>
              ))}
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
