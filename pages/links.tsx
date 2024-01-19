import Layout from "../components/Layout";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinksTab from "../components/homepage/LinksTab";
import { useRedirectToHome } from "../utils/hooks";

export default function HomePageLinks() {
  useRedirectToHome();

  return (
    <Layout>
      <HomePageLayout>
        <LinksTab />
      </HomePageLayout>
    </Layout>
  );
}
