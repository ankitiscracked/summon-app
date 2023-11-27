import Image from "next/image";
import HomePage from "../components/HomePage";
import LandingPage from "../components/homepage/LandingPage";
import Layout from "../components/Layout";
import { useAuth } from "../utils/useAuth";
import SummonSplashScreen from "../components/common/SummonSplashScreen";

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
        <SummonSplashScreen />
      )}
    </>
  );
}
