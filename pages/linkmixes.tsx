import Layout from "../components/Layout";
import ProtectedPage from "../components/common/ProtectedPage";
import HomePageLayout from "../components/homepage/HomePageLayout";
import LinkMixesTab from "../components/homepage/LinkMixesTab";

export default function HomePageLinkmixes() {
  return (
    <ProtectedPage>
      <Layout>
        <HomePageLayout>
          <LinkMixesTab />
        </HomePageLayout>
      </Layout>
    </ProtectedPage>
  );
}
