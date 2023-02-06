import * as Tabs from "@radix-ui/react-tabs";
import RecentsTab from "./RecentsTab";
import InboxTab from "./InboxTab";
import LinksTab from "./LinksTab";
import SessionsTab from "./SessionsTab";

export default function HomePageTabs() {
  const tabHeaders = ["Recent", "Inbox", "Links", "Sessions"];
  return (
    <div className="mt-12 p-4">
      <Tabs.Root defaultValue="Recent">
        <Tabs.List className="flex flex-row space-x-8 rounded-md p-1">
          {tabHeaders.map((header) => (
            <Tabs.Trigger
              key="Recent"
              className="flex items-center space-x-2 rounded-md pr-8"
              value="Recent"
            >
              <p className="text-lg font-extrabold text-gray-700">{header}</p>
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        <Tabs.Content value="Recent">
          <RecentsTab />
        </Tabs.Content>
        <Tabs.Content value="Inbox">
          <InboxTab />
        </Tabs.Content>
        <Tabs.Content value="Links">
          <LinksTab />
        </Tabs.Content>
        <Tabs.Content value="Sessions">
          <SessionsTab />
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
