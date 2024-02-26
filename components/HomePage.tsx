import { useContext } from "react";
import { UserPreferenceContext } from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import HomePageTabs from "./homepage/HomePageTabs";
import QuickNoteForm from "./homepage/QuickNoteForm";
import TimeSaved from "./homepage/TimeSaved";

export default function HomePage() {
  const userPreferences = useContext(UserPreferenceContext);
  const { currentUser: user } = useAuth();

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
        {/* replace this comoponent with 'What we are summoning today?' component
        it should contain a link to a blog post/research paper, etc (knowledge), a link to a song/video (entertainment) and a link to a artefact (innovation)
        call the heading KEI (knowledge, entertainment and innovation)
        */}
        <TimeSaved />
        <QuickNoteForm showStreamSelect={true} />
      </div>
    </div>
  );
}
