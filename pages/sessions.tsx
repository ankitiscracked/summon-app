import Layout from "../components/Layout";
import HomePageLayout from "../components/homepage/HomePageLayout";
import SessionsTab from "../components/homepage/SessionsTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinks() {
  useRedirectToHome();

  return (
    <Layout>
      <HomePageLayout>
        <SessionsTab />
      </HomePageLayout>
    </Layout>
  );
}
