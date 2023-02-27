import axios from "axios";
import { getAuth, signInWithPopup, TwitterAuthProvider } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";

export default function CAllToActions() {
  const { user } = useAuth();

  const authProvider = new TwitterAuthProvider();
  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const [integrationError, setIntegrationError] = useState();

  const { isLoading, error, data, status, refetch } = useQuery(
    "integration",
    async () => {
      try {
        const response = await axios.get(
          `${url}/integrations?serviceName=TWITTER`,
          {
            headers: { idToken: user.getIdToken(true) },
          }
        );
        return response.data;
      } catch (err) {
        console.log(err.message);
      }
    },
    { enabled: !!user }
  );

  async function connectTwitter() {
    const auth = getAuth();
    const result = await signInWithPopup(auth, authProvider);

    const credential = TwitterAuthProvider.credentialFromResult(result);
    const token = credential.accessToken;
    const secret = credential.secret;

    const response = await axios.post(`${url}/integrations`, {
      serviceName: "TWITTER",
      accessToken: token,
      secret: secret,
    });

    if (response.status == 200) {
      refetch();
    } else {
      setIntegrationError(response.errorMessage);
    }
  }

  return (
    <div className="flex h-64 w-[360px] flex-col space-y-2 rounded-md bg-gray-100 p-4">
      <div className="rounded-md bg-white px-4 py-4">
        {data && data.connectionStatus === "SUCCESS" ? (
          <div className="space-y-2">
            <p className="text-lg font-semibold">Twitter is connected. 🎉</p>
            <p className="text-sm">
              You can connect upto 3 Twitter accounts with the pro plan.
            </p>
            <Link
              href="/plans"
              className="font-mono text-sm text-blue-600 underline"
            >
              Check out the plans
            </Link>
          </div>
        ) : (
          <div>
            <p className="font-bold text-gray-600">Import twitter bookmarks</p>
            <p className="text-xs font-medium">
              Bring all your twitter bookmarks to search them with a few clicks!
            </p>
            <button
              onClick={connectTwitter}
              className="mt-4 rounded-md border px-4 py-1 text-sm text-gray-700 shadow-md"
            >
              Connect Twitter
            </button>
            {integrationError && (
              <p className="text-sm font-semibold text-red-500">
                {integrationError}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
