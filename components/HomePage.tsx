import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import { UserPreferenceContext } from "../utils/renderUtils";
import Fallback from "./common/Fallback";
import HelpDropdown from "./common/HelpDropdown";
import HomePageTabs from "./homepage/HomePageTabs";
import TimeSaved from "./homepage/TimeSaved";

export default function HomePage() {
  const userPreferences = useContext(UserPreferenceContext);

  return (
    <div
      className={`${
        userPreferences && userPreferences[SIDEBAR_VISIBLE]
          ? "ml-8 mr-8"
          : "mr-16 ml-24"
      } mt-16 flex flex-row space-x-8 font-sans`}
    >
      <div className=" flex h-screen w-[70%] flex-col">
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
