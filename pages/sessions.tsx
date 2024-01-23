import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import SessionsTab from "../components/homepage/SessionsTab";
import { useRedirectToHome } from "../utils/hooks";
import { useAuth } from "../utils/useAuth";

export default function HomePageLinks() {
  useRedirectToHome(<SummonSplashScreen />);
  const { user } = useAuth();

  return (
    <Layout>
      <HomePageLayout>{user && <SessionsTab />}</HomePageLayout>
    </Layout>
  );
}
