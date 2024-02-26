import Layout from "../components/Layout";
import ProtectedPage from "../components/common/ProtectedPage";
import HomePageLayout from "../components/homepage/HomePageLayout";
import StreamsTab from "../components/homepage/StreamsTab";

export default function HomePageStreams() {
  return (
    <ProtectedPage>
      <Layout>
        <HomePageLayout>
          <StreamsTab />
        </HomePageLayout>
      </Layout>
    </ProtectedPage>
  );
}
