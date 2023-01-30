import * as Tabs from "@radix-ui/react-tabs";
import InboxPanel from "./homepage/InboxPanel";
import LinksPanel from "./LinksPanel";
import NotesPanel from "./NotesPanel";
import ProjectsPanel from "./ProjectsPanel";
import RecentsPanel from "./RecentPanel";
import SessionsPanel from "./SessionsPanel";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function HomeNavigation() {
  const navs = ["Recent", "Inbox", "Links", "Sessions"];
  return (
    <div className="mt-12">
      <Tabs.Root defaultValue="Recent">
        <Tabs.List className="flex flex-row space-x-8 rounded-md p-1">
          {navs.map((nav) => (
            <Tabs.Trigger
              key={nav}
              className="rounded-md py-2 pr-8 text-lg font-extrabold text-gray-700"
              value={nav}
            >
              {nav}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="Recent">
          <RecentsPanel />
        </Tabs.Content>
        <Tabs.Content value="Inbox">
          <InboxPanel />
        </Tabs.Content>
        <Tabs.Content value="Links">
          <LinksPanel />
        </Tabs.Content>
        <Tabs.Content value="Sessions">
          <SessionsPanel />
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
