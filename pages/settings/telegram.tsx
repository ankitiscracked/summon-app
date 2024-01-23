import axios from "axios";
import { useState } from "react";
import { useQueryClient } from "react-query";
import TelegramLoginButton, { TelegramUser } from "telegram-login-button";
import Layout from "../../components/Layout";
import SettingsNavLayout from "../../components/settings/SettingsNavLayout";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useRedirectToHome } from "../../utils/hooks";
import { useApiQuery } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";

function SettingsLoadingMessage({ message }: { message: string }) {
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

export default function TelegramConnection() {
  const { user } = useAuth();
  useRedirectToHome(<SummonSplashScreen />);

  const qc = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);

  const { isLoading, error, data } = useApiQuery<[]>(
    "telegram_users",
    "/telegram_users",
    {
      options: { retry: false },
    }
  );

  async function saveTelegramUser(telgramUser: TelegramUser) {
    const paylaod = {
      telegramUserId: telgramUser.id,
      telegramUserHash: telgramUser.hash,
    };
    try {
      setIsSaving(true);
      await axios.post(`${SUMMON_API_BASE}/telegram_users`, paylaod, {
        headers: { idToken: await user.getIdToken() },
      });
      qc.invalidateQueries("telegram_users");
    } catch (error) {
      console.log(error);
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteTelegramUser() {
    try {
      await axios.delete(`${SUMMON_API_BASE}/telegram_users`, {
        headers: { idToken: await user.getIdToken() },
      });
      qc.invalidateQueries("telegram_users");
    } catch (error) {
      console.log(error);
    }
  }

  if (isLoading) {
    return <SettingsLoadingMessage message="Checking telegram connection" />;
  }

  if (error) {
    console.log(error);
    return (
      <>
        {error.response.status === 404 ? (
          <Layout>
            <SettingsNavLayout>
              <div className="mt-32 flex flex-col items-center justify-center space-y-8">
                <div className="flex flex-col items-center space-y-2">
                  <span className="text-lg font-bold text-gray-700">
                    Telegram not connected
                  </span>
                  <span className="text-xs text-gray-500">
                    Login with telegram to start using the @try_summon_bot to
                    save items
                  </span>
                </div>

                <TelegramLoginButton
                  botName="try_summon_bot"
                  dataOnauth={(user: TelegramUser) => saveTelegramUser(user)}
                />
              </div>
            </SettingsNavLayout>
          </Layout>
        ) : (
          <SettingsLoadingMessage
            message={`Couldn't fetch telegram connection status`}
          />
        )}
      </>
    );
  }

  if (isSaving) {
    return (
      <SettingsLoadingMessage message="Setting up your telegram connection" />
    );
  }

  return (
    <Layout>
      <SettingsNavLayout>
        <div className="mt-32 flex w-full justify-center">
          {data && (
            <div className="flex flex-col items-center">
              <div className="flex flex-col items-center space-y-4">
                <span className="text-lg font-bold text-gray-700">
                  Telegram is connected 😎
                </span>
                <span className="text-xs text-gray-500">
                  Start saving items by chatting with @try_summon_bot in
                  telegram apps
                </span>
              </div>
              <button
                onClick={() => deleteTelegramUser()}
                className="mt-8 rounded-full bg-blue-500 px-4 py-1 text-white"
              >
                {isSaving ? "Disconnecting" : "Disconnect"}
              </button>
            </div>
          )}
        </div>
      </SettingsNavLayout>
    </Layout>
  );
}
