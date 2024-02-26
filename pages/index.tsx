import { useRouter } from "next/router";
import LandingPage from "../components/homepage/LandingPage";
import { useAuth } from "../utils/useAuth";

export default function Home() {
  const { currentUser } = useAuth();
  const router = useRouter();

  if (currentUser) {
    router.push(" /links");
    return null;
  }

  return <LandingPage />;
}
