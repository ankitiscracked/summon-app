import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import StreamsTab from "../components/homepage/StreamsTab";
import { useAuth } from "../utils/useAuth";

export default function HomePageStreams() {
  const { isLoading } = useAuth();
  if (isLoading) return <SummonSplashScreen />;

  return (
    <Layout>
      <HomePageLayout>
        <StreamsTab />
      </HomePageLayout>
    </Layout>
  );
}
