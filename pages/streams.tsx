import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import StreamsTab from "../components/homepage/StreamsTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageStreams() {
  useRedirectToHome(<SummonSplashScreen />);

  return (
    <Layout>
      <HomePageLayout>
        <StreamsTab />
      </HomePageLayout>
    </Layout>
  );
}
