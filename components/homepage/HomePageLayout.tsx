import { useContext } from "react";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import HomePageTabs from "./HomePageTabs";
import QuickNoteForm from "./QuickNoteForm";
import TimeSaved from "./TimeSaved";
import { Spotify } from "react-spotify-embed";

export default function HomePageLayout({ children }) {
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
        <div className="mx-4">
          <p className="font-serif text-xl font-bold text-gray-600">
            Good morning, {user && user.displayName.split(" ")[0]}
          </p>
          <p className="text-sm text-gray-500">
            What are you going to read today?
          </p>
          <HomePageTabs />
          {children}
        </div>
      </div>
      <div className="mt-28 flex w-[28%] flex-col">
        <TimeSaved />
        <QuickNoteForm showStreamSelect={true} />
      </div>
    </div>
  );
}
