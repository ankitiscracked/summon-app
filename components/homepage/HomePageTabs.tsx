import { RowsIcon, ViewHorizontalIcon } from "@radix-ui/react-icons";
import * as Tabs from "@radix-ui/react-tabs";
import { useState } from "react";
import { ExpandedViewContext } from "../../utils/contexts";
import InboxTab from "./InboxTab";
import LinksTab from "./LinksTab";
import RecentsTab from "./RecentsTab";
import SessionsTab from "./SessionsTab";
import { useApiQuery } from "../../utils/hooks";
import { useUserPreferenceMutation } from "../../utils/mutations";
import { useQueryClient } from "react-query";

export default function HomePageTabs() {
  const tabHeaders = ["Recent", "Inbox", "Links", "Sessions"];
  const queryClient = useQueryClient();
  const { updateUserPreference } = useUserPreferenceMutation(queryClient);
  const { data } = useApiQuery<Record<string, any>>(
    "userPreferences",
    "/user/preferences"
  );

  return (
    <div className="px-4">
      <Tabs.Root defaultValue="Recent">
        <div className="flex justify-between">
          <Tabs.List className="flex flex-row space-x-8 rounded-md">
            {tabHeaders.map((header) => (
              <Tabs.Trigger
                key={header}
                className="flex items-center space-x-2 rounded-md pr-8
            text-gray-700 outline-none data-[state=inactive]:text-gray-300"
                value={header}
              >
                <p className="text-lg font-extrabold text-inherit">{header}</p>
              </Tabs.Trigger>
            ))}
          </Tabs.List>

          <div className="items-center space-x-4 rounded-md bg-[#F3F3F3] py-1 px-2">
            <button
              tabIndex={0}
              className={`${
                data.homepageViewType && data.homepageViewType === "LIST"
                  ? "bg-white p-1"
                  : ""
              }  rounded-md text-slate-500`}
            >
              <RowsIcon
                className="h-3.5 w-3.5"
                onClick={() =>
                  updateUserPreference.mutate({
                    name: "homepageViewType",
                    value: "LIST",
                  })
                }
              />
            </button>
            <button
              tabIndex={0}
              className={`${
                data.homepageViewType && data.homepageViewType === "CARD"
                  ? "bg-white p-1"
                  : ""
              } rounded-md text-slate-500`}
            >
              <ViewHorizontalIcon
                className="h-3.5 w-3.5"
                onClick={() =>
                  updateUserPreference.mutate({
                    name: "homepageViewType",
                    value: "CARD",
                  })
                }
              />
            </button>
          </div>
        </div>

        <ExpandedViewContext.Provider value={data.homepageViewType}>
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
        </ExpandedViewContext.Provider>
      </Tabs.Root>
    </div>
  );
}
