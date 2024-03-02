import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import ProtectedPage from "../../components/common/ProtectedPage";
import SettingsNavLayout from "../../components/settings/SettingsNavLayout";
import axios from "axios";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useAuth } from "../../utils/useAuth";

export default function GDriveConnection() {
  const { currentUser } = useAuth();
  async function openOauth2ConsetPage() {
    const response = await axios(
      `${SUMMON_API_BASE}/integration/google/authurl`,
      { headers: { idToken: await currentUser.getIdToken() } }
    );

    const oauth2Url = response.data.oauth2Url;
    window.open(oauth2Url, "_blank");
  }

  return (
    <ProtectedPage>
      <Layout>
        <SettingsNavLayout>
          <div className="mt-32 flex flex-col items-center justify-center space-y-8">
            <div className="flex flex-col items-center space-y-2">
              <span className="text-lg font-bold text-gray-700">
                Google Drive not connected
              </span>
            </div>

            <button
              onClick={openOauth2ConsetPage}
              className="rounded border border-gray-300 p-2"
            >
              Connect Google Drive
            </button>
          </div>
        </SettingsNavLayout>
      </Layout>
    </ProtectedPage>
  );
}
