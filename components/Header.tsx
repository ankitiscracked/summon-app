import * as Dialog from "@radix-ui/react-dialog";
import {
  DoubleArrowRightIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { Dispatch, SetStateAction, useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useQueryClient } from "react-query";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import {
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../utils/renderUtils";
import Fallback from "./common/Fallback";
import LinkDialog from "./common/LinkDialog";
import SettingsMenu from "./common/SettingsMenu";
import { UserPreference } from "../utils/types/authTypes";

export default function Header({
  setOpenCommandPallette,
  setUserPreferences,
}: {
  setOpenCommandPallette: Dispatch<SetStateAction<boolean>>;
  setUserPreferences: Dispatch<SetStateAction<UserPreference>>;
}) {
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());

  return (
    <div className="flex justify-between bg-amber-800 py-2">
      {userPreferences && !userPreferences.sidebarVisible && (
        <div className="ml-8 flex items-center justify-end ">
          <button
            onClick={() => {
              setUserPreferences({ ...userPreferences, sidebarVisible: true });
              updateUserPreference.mutate({
                name: SIDEBAR_VISIBLE,
                value: true,
              });
            }}
            className="flex items-center justify-center rounded-md p-2 text-center hover:bg-slate-200"
          >
            <DoubleArrowRightIcon className="h-4 w-4 text-white" />
          </button>
        </div>
      )}
      <div className="mr-16 flex flex-1 items-center justify-center font-sans">
        <Link href="/">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="white"
            className="bi bi-house h-5 w-5"
            viewBox="0 0 16 16"
          >
            <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293L8.707 1.5ZM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5 5 5Z" />
          </svg>
        </Link>
        <button
          onClick={() => setOpenCommandPallette(true)}
          className="ml-4 flex w-[40%] items-center justify-between rounded-lg bg-white bg-opacity-30 p-1 focus:outline-none"
        >
          <div className="ml-2 flex items-center">
            <MagnifyingGlassIcon className="h-5 w-5 text-white" />
            <p className="ml-2 text-sm text-white">
              Search links, sessions, topics and tags
            </p>
          </div>
          <div className="mx-0-2 space-x-2 text-xs font-semibold text-white">
            <span className="rounded-md border border-slate-300 px-1 py-0.5">
              Ctrl
            </span>
            <span className="rounded-md border border-white px-1 py-0.5   ">
              K
            </span>
          </div>
        </button>
        <LinkDialog
          trigger={
            <Dialog.Trigger asChild>
              <button className="ml-4 flex h-6 items-center rounded-2xl bg-orange-100 px-4 py-1 text-sm text-amber-700 focus:outline-none">
                Add Link
              </button>
            </Dialog.Trigger>
          }
        />
      </div>
      <div className="pr-8">
        <ErrorBoundary FallbackComponent={Fallback}>
          <SettingsMenu />
        </ErrorBoundary>
      </div>
    </div>
  );
}
