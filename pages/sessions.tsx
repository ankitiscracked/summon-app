import Layout from "../components/Layout";
import ProtectedPage from "../components/common/ProtectedPage";
import HomePageLayout from "../components/homepage/HomePageLayout";
import SessionsTab from "../components/homepage/SessionsTab";

export default function HomePageLinks() {
  return (
    <ProtectedPage>
      <Layout>
        <HomePageLayout>
          <SessionsTab />
        </HomePageLayout>
      </Layout>
    </ProtectedPage>
  );
}
