import { DoubleArrowLeftIcon } from "@radix-ui/react-icons";
import { useContext } from "react";
import { useQueryClient } from "react-query";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import {
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import TopTags from "./sidebar/TopTags";
import TopTopics from "./sidebar/TopTopics";

export default function Sidebar({ setUserPreferences }) {
  const { currentUser: user } = useAuth();
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());

  return (
    <div
      className={`fixed left-0 top-0 z-20 h-screen w-[240px] bg-orange-50 p-4 font-sans text-sm transition-all duration-300 ease-in-out ${
        userPreferences && userPreferences.sidebarVisible ? "visible" : "hidden"
      }`}
    >
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-base font-semibold text-gray-700">
            {user && user.displayName}
          </p>
          <button
            className="group rounded-md p-2 hover:bg-amber-800"
            onClick={() => {
              setUserPreferences({ ...userPreferences, sidebarVisible: false });
              updateUserPreference.mutate({
                name: SIDEBAR_VISIBLE,
                value: false,
              });
            }}
          >
            <DoubleArrowLeftIcon className="group-hover:text-white" />
          </button>
        </div>
        <div className="mt-4 flex flex-col space-y-2">
          <TopTags />
          <TopTopics />
        </div>
      </div>
      <div></div>
    </div>
  );
}
