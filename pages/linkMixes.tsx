import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinkMixesTab from "../components/homepage/LinkMixesTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinkmixes() {
  useRedirectToHome(<SummonSplashScreen />);

  return (
    <Layout>
      <HomePageLayout>
        <LinkMixesTab />
      </HomePageLayout>
    </Layout>
  );
}
