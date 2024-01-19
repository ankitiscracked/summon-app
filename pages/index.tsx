import { useRouter } from "next/router";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import LandingPage from "../components/homepage/LandingPage";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const auth = useAuth();
  const router = useRouter();

  if (auth.isLoading) {
    return <SummonSplashScreen />;
  }

  if (auth.user) {
    router.push("/links");
  } else {
    return <LandingPage />;
  }
}
