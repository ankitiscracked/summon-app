import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import { UserPreferenceContext } from "../utils/renderUtils";
import { useLoadSearchIndexes } from "../utils/searchUtils";
import Fallback from "./common/Fallback";
import HomePageTabs from "./homepage/HomePageTabs";
import TimeSaved from "./homepage/TimeSaved";

export default function HomePage() {
  const userPreferences = useContext(UserPreferenceContext);
  console.log("preferences: ", userPreferences);
  useLoadSearchIndexes();

  return (
    <div
      className={`${
        userPreferences && userPreferences[SIDEBAR_VISIBLE]
          ? "ml-[260px] mr-4"
          : "mr-8 ml-8"
      } mt-16 flex flex-row space-x-8 font-sans`}
    >
      <div className=" flex h-screen w-[72%] flex-col">
        <HomePageTabs />
      </div>
      <div className="flex flex-col">
        <ErrorBoundary FallbackComponent={Fallback}>
          <TimeSaved />
        </ErrorBoundary>
        <div className="flex-1"> </div>
      </div>
    </div>
  );
}
