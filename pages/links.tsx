import Layout from "../components/Layout";
import ProtectedPage from "../components/common/ProtectedPage";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinksTab from "../components/homepage/LinksTab";

export default function HomePageLinks() {
  return (
    <ProtectedPage>
      <Layout>
        <HomePageLayout>
          <LinksTab />
        </HomePageLayout>
      </Layout>
    </ProtectedPage>
  );
}
