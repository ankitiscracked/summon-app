import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import InboxTab from "../components/homepage/InboxTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinks() {
  useRedirectToHome(<SummonSplashScreen />);

  return (
    <Layout>
      <HomePageLayout>
        <InboxTab />
      </HomePageLayout>
    </Layout>
  );
}
