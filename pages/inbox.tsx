import Layout from "../components/Layout";
import HomePageLayout from "../components/homepage/HomePageLayout";
import InboxTab from "../components/homepage/InboxTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinks() {
  useRedirectToHome();

  return (
    <Layout>
      <HomePageLayout>
        <InboxTab />
      </HomePageLayout>
    </Layout>
  );
}
