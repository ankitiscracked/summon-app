import { ClockIcon, EnvelopeClosedIcon } from "@radix-ui/react-icons";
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
          <Tabs.Trigger
            key="Recent"
            className="flex items-center space-x-2 rounded-md pr-8"
            value="Recent"
          >
            <p className="text-lg font-extrabold text-gray-700">Recent</p>
          </Tabs.Trigger>
          <Tabs.Trigger
            key="Inbox"
            className="flex items-center space-x-2 rounded-md pr-8"
            value="Inbox"
          >
            <p className="text-lg font-extrabold text-gray-700">Inbox</p>
          </Tabs.Trigger>
          <Tabs.Trigger
            key="Links"
            className="rounded-md py-2 pr-8 text-lg font-extrabold text-gray-700"
            value="Links"
          >
            Links
          </Tabs.Trigger>
          <Tabs.Trigger
            key="Sessions"
            className="rounded-md py-2 pr-8 text-lg font-extrabold text-gray-700"
            value="Sessions"
          >
            Sessions
          </Tabs.Trigger>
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
