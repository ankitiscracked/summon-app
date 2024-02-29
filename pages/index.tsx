import { useRouter } from "next/router";
import LandingPage from "../components/homepage/LandingPage";
import { useAuth } from "../utils/useAuth";
import { useEffect } from "react";
import axios from "axios";
import { SUMMON_API_BASE } from "../utils/constants";

export default function Home() {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    async function saveUser() {
      try {
        const idToken = await currentUser.getIdToken();
        const result = await axios.get<{ exists: boolean }>(
          `${SUMMON_API_BASE}/user/current/exists`,
          { headers: { idToken: idToken } }
        );
        if (!result.data.exists) {
          await axios.post(
            `${SUMMON_API_BASE}/user/current`,
            { user: currentUser },
            { headers: { idToken: idToken } }
          );
        }
      } catch (error) {
        console.log(error);
      }
    }

    if (currentUser) {
      saveUser();
    }
  }, [currentUser]);

  if (currentUser) {
    router.push(" /links");
    return null;
  }

  return <LandingPage />;
}
