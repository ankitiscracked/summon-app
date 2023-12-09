import { useRouter } from "next/router";
import { useEffect } from "react";
import LandingPage from "../components/homepage/LandingPage";
import { useAuth } from "../utils/useAuth";
import SummonSplashScreen from "../components/common/SummonSplashScreen";

export default function Home() {
  const auth = useAuth();
  const router = useRouter();

  if (auth.loggedOut) {
    return <LandingPage />;
  }

  useEffect(() => {
    if (auth.user) {
      router.push("/links");
    }
  }, [auth.user]);

  return <SummonSplashScreen />;
}
