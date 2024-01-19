import Layout from "../components/Layout";
import HomePageLayout from "../components/homepage/HomePageLayout";
import StreamsTab from "../components/homepage/StreamsTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinks() {
  useRedirectToHome();
  return (
    <Layout>
      <HomePageLayout>
        <StreamsTab />
      </HomePageLayout>
    </Layout>
  );
}
