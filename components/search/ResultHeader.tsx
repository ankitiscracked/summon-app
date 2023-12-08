import { HashtagIcon } from "@heroicons/react/24/outline";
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
import { Filter } from "../../utils/types/queryTypes";

export default function ResultHeader({ filters }: { filters: Filter[] }) {
  const queryClient = useQueryClient();
  const { updateUserPreference } = useUserPreferenceMutation(queryClient);
  const { setUserPreferencesAction } = useContext(CommonActionsContext);

  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div className="flex justify-between">
      {filters[0].type === "Topic" && (
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-semibold text-gray-700">
            Links under
          </span>
          <div className="flex items-center space-x-2 rounded-md bg-orange-100 px-3 py-0.5 text-amber-800">
            <TargetIcon />
            <p className="text-xl font-semibold">{filters[0].value.title}</p>
          </div>
        </div>
      )}

      {filters[0].type === "Tag" && (
        <div className="flex items-center space-x-2">
          <span className="text-2xl font-semibold text-gray-700">
            Links and Sessions under
          </span>
          <div className="flex items-center space-x-2 rounded-md bg-orange-100 px-3 py-0.5 text-amber-800">
            <HashtagIcon />
            <p className="text-xl font-semibold">{filters[0].value.title}</p>
          </div>
        </div>
      )}
      {/* {data && <Filters filterMetadata={data.filterMetadata} />} */}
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
