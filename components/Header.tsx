import * as Dialog from "@radix-ui/react-dialog";
import {
  DoubleArrowRightIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Image from "next/image";
import Link from "next/link";
import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useQueryClient } from "react-query";
import summonLogo from "../public/Summon.png";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import {
  UserPreferenceContext,
  useUserPreferenceMutation,
} from "../utils/renderUtils";
import Fallback from "./common/Fallback";
import LinkDialog from "./common/LinkDialog";
import SettingsMenu from "./common/SettingsMenu";
import LinkDialogTrigger from "./links/LinkDialogTrigger";

export default function Header({ setOpenCommandPallette }) {
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());

  return (
    <div className="mt-4 flex justify-between">
      {userPreferences && !userPreferences[SIDEBAR_VISIBLE] && (
        <div className="ml-24 flex items-center justify-end">
          <button
            onClick={() =>
              updateUserPreference.mutate({
                name: SIDEBAR_VISIBLE,
                value: true,
              })
            }
            className="flex items-center justify-center rounded-md p-2 text-center hover:bg-slate-200"
          >
            <DoubleArrowRightIcon className="h-4 w-4 text-gray-800" />
          </button>
        </div>
      )}
      <div className="mr-16 flex flex-1 items-center justify-center font-sans">
        <Link href="/" className="text-2xl font-extrabold italic text-blue-600">
          <Image src={summonLogo} alt="Summon Logo" width={36} height={36} />
        </Link>
        <button
          onClick={() => setOpenCommandPallette(true)}
          className="ml-4 flex w-[40%] items-center justify-between rounded-lg bg-[#F3F3F3] p-2 focus:outline-none"
        >
          <div className="ml-2 flex items-center ">
            <MagnifyingGlassIcon className="h-5 w-5 text-slate-500" />
            <p className="ml-2 text-base text-slate-500">
              Search links, sessions, topics and tags
            </p>
          </div>
          <div className="mx-0-2 space-x-2 text-xs font-semibold text-slate-500">
            <span className="rounded-md border border-slate-300 px-1 py-0.5">
              Ctrl
            </span>
            <span className="rounded-md border border-slate-300 px-1 py-0.5   ">
              K
            </span>
          </div>
        </button>
        <LinkDialog
          trigger={
            <LinkDialogTrigger>
              <button className="ml-4 rounded-2xl bg-slate-600 px-4 py-1 text-sm text-white focus:outline-none">
                Add Link
              </button>
            </LinkDialogTrigger>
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
