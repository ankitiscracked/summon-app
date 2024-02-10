import { RowsIcon, ViewHorizontalIcon } from "@radix-ui/react-icons";
import Link from "next/link";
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
import { useRouter } from "next/router";
import EntitySelector from "./EntitySelector";

export default function HomePageTabs() {
  const tabHeaders = ["Links", "Streams", "Sessions", "Linkmixes"];
  const queryClient = useQueryClient();
  const { updateUserPreference } = useUserPreferenceMutation(queryClient);
  const userPreferences = useContext(UserPreferenceContext);
  const { setUserPreferencesAction } = useContext(CommonActionsContext);
  const router = useRouter();
  return (
    <div className="mt-4 lg:mt-8">
      <div className="flex items-center justify-between">
        <div className="hidden flex-row space-x-8 rounded-md lg:flex">
          {tabHeaders.map((header) => (
            <Link
              href={header.toLowerCase()}
              key={header}
              className={`flex items-center space-x-2 rounded-md pr-8 outline-none ${
                "/" + header.toLowerCase() === router.asPath
                  ? "text-gray-700"
                  : "text-gray-300"
              }`}
            >
              <p className="text-lg font-extrabold text-inherit">{header}</p>
            </Link>
          ))}
        </div>
        <EntitySelector activeRoute={router.route.replace("/", "")} />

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
    </div>
  );
}
