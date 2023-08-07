import { RowsIcon, ViewHorizontalIcon } from "@radix-ui/react-icons";
import * as Tabs from "@radix-ui/react-tabs";
import { useContext } from "react";
import { useQueryClient } from "react-query";
import {
  CARD_VIEW,
  HOMEPAGE_ITEM_VIEW,
  LIST_VIEW,
} from "../../utils/constants";
import {
  CommonActionsContext,
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../../utils/renderUtils";
import InboxTab from "./InboxTab";
import LinksTab from "./LinksTab";
import RecentsTab from "./RecentsTab";
import SessionsTab from "./SessionsTab";
import StreamsTab from "./StreamsTab";

export default function HomePageTabs() {
  const tabHeaders = ["Links", "Streams", "Sessions", "Inbox"];
  const queryClient = useQueryClient();
  const { updateUserPreference } = useUserPreferenceMutation(queryClient);
  const userPreferences = useContext(UserPreferenceContext);
  const { setUserPreferencesAction } = useContext(CommonActionsContext);

  return (
    <div className="mt-8 px-4">
      <Tabs.Root defaultValue="Links">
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
                userPreferences && userPreferences.homepageItemView === "LIST"
                  ? "bg-white p-1"
                  : ""
              }  rounded-md text-slate-500`}
            >
              <RowsIcon
                className="h-3.5 w-3.5"
                onClick={() => {
                  setUserPreferencesAction({
                    ...userPreferences,
                    homepageItemView: "LIST",
                  });
                  updateUserPreference.mutate({
                    name: HOMEPAGE_ITEM_VIEW,
                    value: LIST_VIEW,
                  });
                }}
              />
            </button>
            <button
              tabIndex={0}
              className={`${
                userPreferences && userPreferences.homepageItemView === "CARD"
                  ? "bg-white p-1"
                  : ""
              } rounded-md text-slate-500`}
            >
              <ViewHorizontalIcon
                className="h-3.5 w-3.5"
                onClick={() => {
                  setUserPreferencesAction({
                    ...userPreferences,
                    homepageItemView: "CARD",
                  });
                  updateUserPreference.mutate({
                    name: HOMEPAGE_ITEM_VIEW,
                    value: CARD_VIEW,
                  });
                }}
              />
            </button>
          </div>
        </div>

        <Tabs.Content value="Links">
          <LinksTab />
        </Tabs.Content>
        <Tabs.Content value="Streams">
          <StreamsTab />
        </Tabs.Content>
        <Tabs.Content value="Sessions">
          <SessionsTab />
        </Tabs.Content>
        <Tabs.Content value="Inbox">
          <InboxTab />
        </Tabs.Content>
      </Tabs.Root>
    </div>
  );
}
