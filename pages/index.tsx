import Image from "next/image";
import HomePage from "../components/HomePage";
import LandingPage from "../components/homepage/LandingPage";
import Layout from "../components/Layout";
import summonLogo from "../public/Summon.png";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const auth = useAuth();

  if (auth.loggedOut) {
    return <LandingPage />;
  }

  return (
    <>
      {auth.user ? (
        <Layout>
          <HomePage />
        </Layout>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <Image src={summonLogo} alt="Summon Logo" />
        </div>
      )}
    </>
  );
}
