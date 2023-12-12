import { useContext } from "react";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import HomePageTabs from "./HomePageTabs";
import QuickNoteForm from "./QuickNoteForm";
import TimeSaved from "./TimeSaved";

export default function HomePageLayout({ children }) {
  const userPreferences = useContext(UserPreferenceContext);
  const { user } = useAuth();

  function getTimeOfDay() {
    const date = new Date();
    const hours = date.getHours();

    if (hours >= 5 && hours < 12) {
      return "Morning";
    } else if (hours >= 12 && hours < 18) {
      return "Afternoon";
    } else {
      return "Evening";
    }
  }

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
            Good {getTimeOfDay()}, {user && user.displayName.split(" ")[0]}
          </p>
          <p className="text-sm text-gray-500">
            What are you going to summon today?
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
