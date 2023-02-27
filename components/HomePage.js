import { useContext } from "react";
import { SidebarContext } from "../utils/contexts";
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
      <div className=" flex w-[70%] flex-col">
        {/* <HeroSection /> */}
        <HomePageTabs />
      </div>
      <CAllToActions />
    </div>
  );
}
