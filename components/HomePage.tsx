import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { UserPreferenceContext } from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import Fallback from "./common/Fallback";
import HomePageTabs from "./homepage/HomePageTabs";
import TimeSaved from "./homepage/TimeSaved";
import NotesEditor from "./notes/NotesEditor";
import QuickNoteForm from "./homepage/QuickNoteForm";

export default function HomePage() {
  const userPreferences = useContext(UserPreferenceContext);
  const { user } = useAuth();

  return (
    <div
      className={`${
        userPreferences && userPreferences.sidebarVisible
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
      <div className="mt-28 flex w-[28%] flex-col">
        <ErrorBoundary FallbackComponent={Fallback}>
          <TimeSaved />
        </ErrorBoundary>
        <div className="mt-8">
          <h3 className="font-bold text-gray-700">
            Enter your stream of consciousness
          </h3>
          {/* <div className="mt-2 h-64 w-full rounded-md">
            <NotesEditor />
          </div> */}
          <QuickNoteForm />
        </div>
      </div>
    </div>
  );
}
