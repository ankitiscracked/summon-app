import * as Tabs from "@radix-ui/react-tabs";
import { QueryClientProvider } from "react-query";
import LinksPanel from "./LinksPanel";
import NotesPanel from "./NotesPanel";
import ProjectsPanel from "./ProjectsPanel";
import RecentsPanel from "./RecentPanel";
import SessionsPanel from "./SessionsPanel";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function HomeNavigation() {
  const navs = ["Recent", "Links", "Sessions", "Projects", "Notes"];
  return (
    <div className="mt-12 flex flex-col items-start">
      <Tabs.Root defaultValue="recent">
        <Tabs.List className="flex flex-row space-x-8 rounded-md p-1">
          {navs.map((nav) => (
            <Tabs.Trigger
              className={({ selected }) =>
                classNames(
                  "rounded-md px-12 py-2 text-xl font-bold text-slate-600",
                  selected
                    ? "bg-gray-200 text-slate-600 shadow"
                    : "text-slate-300 hover:text-slate-500"
                )
              }
              value={nav}
            >
              {nav}
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="recent">
          <QueryClientProvider>
            <RecentsPanel />
          </QueryClientProvider>
        </Tabs.Content>
        <Tabs.Content value="links">
          <QueryClientProvider>
            <LinksPanel />
          </QueryClientProvider>
        </Tabs.Content>
        <Tabs.Content value="sessions">
          <QueryClientProvider>
            <SessionsPanel />
          </QueryClientProvider>
        </Tabs.Content>
        <Tabs.Content value="projects">
          <QueryClientProvider>
            <ProjectsPanel />
          </QueryClientProvider>
        </Tabs.Content>
        <Tabs.Content value="notes">
          <QueryClientProvider>
            <NotesPanel />
          </QueryClientProvider>
        </Tabs.Content>
      </Tabs.Root>

      <div className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex h-16 w-1/2 rounded-md border bg-white p-4 opacity-100 shadow-lg">
        <p className="font-semibold text-slate-600">2 links selected</p>
        <div className="ml-auto flex items-center space-x-2">
          <button className=" rounded-md border p-2 font-semibold text-slate-600">
            Share
          </button>
          <button className=" rounded-md border p-2 font-semibold text-slate-600">
            Create link collection
          </button>
          <button className=" rounded-md border p-2 font-semibold text-slate-600">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
