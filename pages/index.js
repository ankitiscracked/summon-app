import Link from "next/link";
import HeroSection from "../components/HeroSection";
import CAllToActions from "../components/homepage/CallToActions";
import HomePageTabs from "../components/homepage/HomePageTabs";
import LandingPage from "../components/homepage/LandingPage";
import Layout from "../components/Layout";
import SessionResumeProgress from "../components/sessions/SessionResumeProgress";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const auth = useAuth();

  //logout from app and extension
  function handleOnLogoutClick() {
    auth.logOut();
    // window.postMessage({ type: "FROM_SUMMON" }, "*");
  }

  if (auth.loggedOut) {
    return <LandingPage />;
  }

  return (
    <>
      {auth.user ? (
        <Layout>
          <div className="mx-24 flex flex-row space-x-4 font-sans">
            <div className=" flex w-3/4 flex-col">
              {/* <HeroSection /> */}
              <HomePageTabs />
            </div>
            <CAllToActions />
          </div>
        </Layout>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <div>
            <p className="text-4xl font-extrabold text-gray-700">Summon</p>
          </div>
        </div>
      )}
    </>
  );
}
