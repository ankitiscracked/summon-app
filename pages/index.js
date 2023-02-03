import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import HeroSection from "../components/HeroSection";
import HomeNavigation from "../components/HomeNavigtion";
import ActionsPanel from "../components/homepage/ActionsPanel";
import Layout from "../components/Layout";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const [apiResText, setApiResText] = useState();
  const router = useRouter();
  const auth = useAuth();

  function handleOnLogoutClick() {
    auth.logOut();
    // window.postMessage({ type: "FROM_SUMMON" }, "*");
  }

  return (
    <>
      {auth.user ? (
        <Layout>
          <div className="mx-24 flex flex-row space-x-4 font-sans subpixel-antialiased">
            <div className=" flex w-3/4 flex-col">
              <HeroSection />
              <HomeNavigation />
            </div>
            <ActionsPanel />
          </div>
        </Layout>
      ) : (
        <Link href="/login">Sign In</Link>
      )}
    </>
  );
}
