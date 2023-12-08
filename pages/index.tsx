import HomePage from "../components/HomePage";
import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import LandingPage from "../components/homepage/LandingPage";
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
        <SummonSplashScreen />
      )}
    </>
  );
}
