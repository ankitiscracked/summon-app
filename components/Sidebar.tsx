import {
  DoubleArrowLeftIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useQueryClient } from "react-query";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import {
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import Fallback from "./common/Fallback";
import TopTags from "./sidebar/TopTags";
import TopTopics from "./sidebar/TopTopics";

export default function Sidebar() {
  const auth = useAuth();
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());
  return (
    <div
      className={`w-1/5 bg-[#F8F8FA] p-4 font-sans text-sm ${
        userPreferences && userPreferences[SIDEBAR_VISIBLE]
          ? "visible"
          : "hidden"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-gray-700">
          {auth.user.displayName}
        </p>
        <button
          className="rounded-md p-2 hover:bg-slate-200"
          onClick={() =>
            updateUserPreference.mutate({ name: SIDEBAR_VISIBLE, value: false })
          }
        >
          <DoubleArrowLeftIcon />
        </button>
      </div>
      <div className="mt-4 flex flex-col space-y-2">
        <ErrorBoundary FallbackComponent={Fallback}>
          <TopTags />
        </ErrorBoundary>

        <ErrorBoundary FallbackComponent={Fallback}>
          <TopTopics />
        </ErrorBoundary>
        <div className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
          <MagnifyingGlassIcon className="h-4 w-4" />
          <Link href="/searches">Saved Searches</Link>
        </div>
      </div>
    </div>
  );
}
