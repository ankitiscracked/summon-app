import axios from "axios";
import { useQueryClient } from "react-query";
import Layout from "../../components/Layout";
import ProtectedPage from "../../components/common/ProtectedPage";
import SettingsNavLayout from "../../components/settings/SettingsNavLayout";
import { GDRIVE, SUMMON_API_BASE } from "../../utils/constants";
import { useApiQuery } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import SettingsLoadingMessage from "./SettingsLoadingMessage";

export default function GDriveConnection() {
  const { currentUser } = useAuth();
  const qc = useQueryClient();
  const {
    isLoading: isFetching,
    error,
    data,
  } = useApiQuery<[]>("gdrive_integration", `/integration/${GDRIVE}`, {
    options: { retry: false },
  });

  async function openOauth2ConsetPage() {
    const response = await axios(
      `${SUMMON_API_BASE}/integration/google/authurl`,
      { headers: { idToken: await currentUser.getIdToken() } }
    );

    const oauth2Url = response.data.oauth2Url;
    window.open(oauth2Url, "_blank");
  }

  async function deleteGdriveConnection() {
    try {
      await axios.delete(`${SUMMON_API_BASE}/integration/${GDRIVE}`, {
        headers: { idToken: await currentUser.getIdToken() },
      });
      qc.invalidateQueries("gdrive_integration");
    } catch (error) {
      console.log(error);
    }
  }

  if (isFetching) {
    return (
      <SettingsLoadingMessage message="Checking google drive connection" />
    );
  }

  if (error) {
    return (
      <>
        {error.response.status === 404 ? (
          <Layout>
            <SettingsNavLayout>
              <div className="mt-32 flex flex-col items-center justify-center space-y-8">
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-lg font-bold text-gray-700">
                    Google Drive not connected
                  </span>
                  <span className="text-xs text-gray-500">
                    Login with google to start using the @try_summon_bot to save
                    images
                  </span>
                </div>

                <button
                  onClick={openOauth2ConsetPage}
                  className="rounded-full bg-red-500 px-4 py-2 text-sm text-white"
                >
                  Login with Google
                </button>
              </div>
            </SettingsNavLayout>
          </Layout>
        ) : (
          <SettingsLoadingMessage
            message={`Couldn't fetch google drive connection status`}
          />
        )}
      </>
    );
  }

  return (
    <ProtectedPage>
      <Layout>
        <SettingsNavLayout>
          <div className="mt-32 flex w-full justify-center">
            {data && (
              <div className="flex flex-col items-center">
                <div className="flex flex-col items-center space-y-4">
                  <span className="text-lg font-bold text-gray-700">
                    Google drive is connected 😎
                  </span>
                  <span className="text-xs text-gray-500">
                    Start saving images by chatting with @try_summon_bot in
                    telegram apps
                  </span>
                </div>
                <button
                  onClick={() => deleteGdriveConnection()}
                  className="mt-8 rounded-full bg-blue-500 px-4 py-1 text-white"
                >
                  Disconnect
                </button>
              </div>
            )}
          </div>
        </SettingsNavLayout>
      </Layout>
    </ProtectedPage>
  );
}
