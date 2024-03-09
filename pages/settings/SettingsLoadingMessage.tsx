import Layout from "../../components/Layout";
import SettingsNavLayout from "../../components/settings/SettingsNavLayout";

export default function SettingsLoadingMessage({
  message,
}: {
  message: string;
}) {
  return (
    <Layout>
      <SettingsNavLayout>
        <div className="mt-32 flex items-center justify-center">
          <span className="rounded-md bg-orange-100 p-2 text-amber-800">
            {message}
          </span>
        </div>
      </SettingsNavLayout>
    </Layout>
  );
}
