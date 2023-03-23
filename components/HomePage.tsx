import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { SidebarContext } from "../utils/contexts";
import Fallback from "./common/Fallback";
import CAllToActions from "./homepage/CallToActions";
import HomePageTabs from "./homepage/HomePageTabs";

export default function HomePage() {
  const sidebarVisible = useContext(SidebarContext);

  return (
    <div
      className={`${
        sidebarVisible ? "ml-8 mr-8" : "mr-16 ml-24"
      } mt-16 flex flex-row space-x-8 font-sans`}
    >
      <div className=" flex h-screen w-[70%] flex-col">
        <HomePageTabs />
      </div>
      <ErrorBoundary FallbackComponent={Fallback}>
        <CAllToActions />
      </ErrorBoundary>
    </div>
  );
}
