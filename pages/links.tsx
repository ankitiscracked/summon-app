import { useRouter } from "next/router";
import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinksTab from "../components/homepage/LinksTab";
import { useAuth } from "../utils/useAuth";

export default function HomePageLinks() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <HomePageLayout>
            <LinksTab />
          </HomePageLayout>
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
