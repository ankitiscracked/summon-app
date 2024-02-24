import {
  DashboardIcon,
  RowsIcon,
  TargetIcon,
  ViewHorizontalIcon,
} from "@radix-ui/react-icons";
import { useContext } from "react";
import { useQueryClient } from "react-query";
import {
  CARD_VIEW,
  GRID_VIEW,
  LIST_VIEW,
  SEARCH_RESULT_ITEM_VIEW,
} from "../../utils/constants";
import {
  CommonActionsContext,
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../../utils/renderUtils";
import { useRouter } from "next/router";
import _ from "lodash";

export default function ResultHeader() {
  const router = useRouter();

  let headerTitle: string;
  if (router.query?.type === "TOPIC") headerTitle = "Links under";
  else {
    if (router.query?.itemType) {
      const itemType = router.query.itemType as string;
      headerTitle = `${_.capitalize(itemType.toLowerCase())}s under`;
    } else headerTitle = "Links and Sessions under";
  }

  const queryClient = useQueryClient();
  const { updateUserPreference } = useUserPreferenceMutation(queryClient);
  const { setUserPreferencesAction } = useContext(CommonActionsContext);

  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div className="flex justify-between">
      <div className="flex items-center space-x-2">
        <span className="text-2xl font-semibold text-gray-700">
          {headerTitle}
        </span>
        <span className="rounded-md bg-orange-100 px-2 py-1 text-xl font-bold text-amber-800">
          {router.query.value}
        </span>
      </div>

      <div className="items-center space-x-4 rounded-md bg-[#F3F3F3] py-1 px-2">
        <button
          tabIndex={0}
          className={`${
            userPreferences && userPreferences.searchResultItemView === "LIST"
              ? "bg-white p-1"
              : ""
          }  rounded-md text-slate-500`}
        >
          <RowsIcon
            className="h-3.5 w-3.5"
            onClick={() => {
              setUserPreferencesAction({
                ...userPreferences,
                searchResultItemView: "LIST",
              });
              updateUserPreference.mutate({
                name: SEARCH_RESULT_ITEM_VIEW,
                value: LIST_VIEW,
              });
            }}
          />
        </button>

        <button
          tabIndex={0}
          className={`${
            userPreferences && userPreferences.searchResultItemView === "CARD"
              ? "bg-white p-1"
              : ""
          } rounded-md text-slate-500`}
        >
          <ViewHorizontalIcon
            className="h-3.5 w-3.5"
            onClick={() => {
              setUserPreferencesAction({
                ...userPreferences,
                searchResultItemView: "CARD",
              });
              updateUserPreference.mutate({
                name: SEARCH_RESULT_ITEM_VIEW,
                value: CARD_VIEW,
              });
            }}
          />
        </button>

        <button
          tabIndex={0}
          className={`${
            userPreferences && userPreferences.searchResultItemView === "GRID"
              ? "bg-white p-1"
              : ""
          } rounded-md text-slate-500`}
        >
          <DashboardIcon
            className="h-3.5 w-3.5"
            onClick={() => {
              setUserPreferencesAction({
                ...userPreferences,
                searchResultItemView: "GRID",
              });
              updateUserPreference.mutate({
                name: SEARCH_RESULT_ITEM_VIEW,
                value: GRID_VIEW,
              });
            }}
          />
        </button>
      </div>
    </div>
  );
}
