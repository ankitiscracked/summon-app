import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { SIDEBAR_VISIBLE } from "../utils/constants";
import { UserPreferenceContext } from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import Fallback from "./common/Fallback";
import HomePageTabs from "./homepage/HomePageTabs";
import TimeSaved from "./homepage/TimeSaved";
import NotesEditor from "./notes/NotesEditor";

export default function HomePage() {
  const userPreferences = useContext(UserPreferenceContext);
  const { user } = useAuth();

  return (
    <div
      className={`${
        userPreferences && userPreferences[SIDEBAR_VISIBLE]
          ? "ml-[260px] mr-4"
          : "ml-8 mr-8"
      } flex flex-row space-x-8 font-sans`}
    >
      <div className="mt-8 flex h-screen w-[72%] flex-col">
        <div className="ml-4">
          <p className="font-serif text-xl font-bold text-gray-600">
            Good morning, {user && user.displayName.split(" ")[0]}
          </p>
          <p className="text-sm text-gray-500">
            What are you going to read today?
          </p>
        </div>
        <HomePageTabs />
      </div>
      <div className="mt-28 flex flex-col">
        <ErrorBoundary FallbackComponent={Fallback}>
          <TimeSaved />
        </ErrorBoundary>
        <div className="mt-8">
          <h3 className="text-lg font-bold text-gray-700">Quick note</h3>
          <div className="mt-2 h-64 w-full rounded-md">
            <NotesEditor />
          </div>
        </div>
      </div>
    </div>
  );
}
