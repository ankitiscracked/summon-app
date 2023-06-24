import {
  DoubleArrowRightIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import { useContext } from "react";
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
import LinkDialogTrigger from "./links/LinkDialogTrigger";

export default function Header({ setOpenCommandPallette }) {
  const userPreferences = useContext(UserPreferenceContext);
  const { updateUserPreference } = useUserPreferenceMutation(useQueryClient());

  return (
    <div className="flex justify-between bg-amber-800 py-2">
      {userPreferences && !userPreferences[SIDEBAR_VISIBLE] && (
        <div className="ml-8 flex items-center justify-end ">
          <button
            onClick={() =>
              updateUserPreference.mutate({
                name: SIDEBAR_VISIBLE,
                value: true,
              })
            }
            className="flex items-center justify-center rounded-md p-2 text-center hover:bg-slate-200"
          >
            <DoubleArrowRightIcon className="h-4 w-4 text-white" />
          </button>
        </div>
      )}
      <div className="mr-16 flex flex-1 items-center justify-center font-sans">
        {/* <Link href="/">
          <Image src={summonLogo} alt="Summon Logo" width={36} height={36} />
        </Link> */}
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
            <LinkDialogTrigger>
              <button className="ml-4 flex h-6 items-center rounded-2xl bg-orange-100 px-4 py-1 text-sm text-amber-700 focus:outline-none">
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
