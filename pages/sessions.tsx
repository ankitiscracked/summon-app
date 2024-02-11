import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import SessionsTab from "../components/homepage/SessionsTab";
import { useAuth } from "../utils/useAuth";

export default function HomePageLinks() {
  const { isLoading } = useAuth();
  if (isLoading) return <SummonSplashScreen />;

  return (
    <Layout>
      <HomePageLayout>
        <SessionsTab />
      </HomePageLayout>
    </Layout>
  );
}
