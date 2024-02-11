import { useRouter } from "next/router";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import LandingPage from "../components/homepage/LandingPage";
import { useAuth } from "../utils/useAuth";
import { useEffect } from "react";

export default function Home() {
  const { isLoading, user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) {
      router.push("/links");
    }
  }, [user]);

  if (isLoading) {
    return <SummonSplashScreen />;
  }

  if (!user) return <LandingPage />;
}
