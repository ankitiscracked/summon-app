import { useContext } from "react";
import { UserPreferenceContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import HomePageTabs from "./HomePageTabs";
import QuickNoteForm from "./QuickNoteForm";
import TimeSaved from "./TimeSaved";

export default function HomePageLayout({ children }) {
  const userPreferences = useContext(UserPreferenceContext);
  const { currentUser: user } = useAuth();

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
          ? "lg:ml-[260px] lg:mr-4"
          : "lg:ml-8 lg:mr-8"
      } flex flex-row space-x-8 font-sans`}
    >
      <div className="mt-3 flex h-screen grow flex-col px-4 lg:mt-8 lg:w-[72%]">
        <div className="lg:mx-4">
          <p className="font-serif text-base font-bold text-gray-600 lg:text-2xl">
            Good {getTimeOfDay()}, {user && user.displayName.split(" ")[0]}
          </p>
          <p className="text-xs text-gray-500 lg:text-sm">
            What are you going to summon today?
          </p>
          <HomePageTabs />
          {children}
        </div>
      </div>
      <div className="mt-28 hidden w-[28%] flex-col lg:flex">
        <TimeSaved />
        <QuickNoteForm showStreamSelect={true} />
      </div>
    </div>
  );
}
