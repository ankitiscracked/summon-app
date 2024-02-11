import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinkMixesTab from "../components/homepage/LinkMixesTab";
import { useAuth } from "../utils/useAuth";

export default function HomePageLinkmixes() {
  const { isLoading } = useAuth();
  if (isLoading) return <SummonSplashScreen />;

  return (
    <Layout>
      <HomePageLayout>
        <LinkMixesTab />
      </HomePageLayout>
    </Layout>
  );
}
