import Link from "next/link";
import HeroSection from "../components/HeroSection";
import CAllToActions from "../components/homepage/CallToActions";
import HomePageTabs from "../components/homepage/HomePageTabs";
import Layout from "../components/Layout";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const auth = useAuth();

  //logout from app and extension
  function handleOnLogoutClick() {
    auth.logOut();
    // window.postMessage({ type: "FROM_SUMMON" }, "*");
  }

  return (
    <>
      {auth.user ? (
        <Layout>
          <div className="mx-24 flex flex-row space-x-4 font-sans">
            <div className=" flex w-3/4 flex-col">
              <HeroSection />
              <HomePageTabs />
            </div>
            <CAllToActions />
          </div>
        </Layout>
      ) : (
        <Link href="/login">Sign In</Link>
      )}
    </>
  );
}
