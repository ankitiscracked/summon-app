import {
  ClipboardCopyIcon,
  DoubleArrowLeftIcon,
  FileTextIcon,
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
import { MusicalNoteIcon } from "@heroicons/react/24/outline";

export default function Sidebar({ setUserPreferences }) {
  const { user } = useAuth();
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());
  return (
    <div
      className={`fixed left-0 top-0 h-screen w-[240px] bg-orange-50 p-4 font-sans text-sm transition-all duration-300 ease-in-out ${
        userPreferences && userPreferences.sidebarVisible ? "visible" : "hidden"
      }`}
    >
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <p className="text-base font-semibold text-gray-700">
            {user && user.displayName}
          </p>
          <button
            className="rounded-md p-2 hover:bg-slate-200"
            onClick={() => {
              setUserPreferences({ ...userPreferences, sidebarVisible: false });
              updateUserPreference.mutate({
                name: SIDEBAR_VISIBLE,
                value: false,
              });
            }}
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
          <Link
            href="/searches"
            className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200"
          >
            <MagnifyingGlassIcon className="h-4 w-4" />

            <p>Saved Searches</p>
          </Link>
          <Link
            href="/copiedLinks"
            className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200"
          >
            <ClipboardCopyIcon className="h-4 w-4" />

            <p>Copied Links</p>
          </Link>
          <Link
            href="/linkMixes"
            className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200"
          >
            <MusicalNoteIcon className="h-4 w-4" />

            <p>Link Mixes</p>
          </Link>
          <Link
            href="/notes"
            className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200"
          >
            <FileTextIcon className="h-4 w-4" />

            <p>Notes</p>
          </Link>
        </div>
      </div>
      <div></div>
    </div>
  );
}
