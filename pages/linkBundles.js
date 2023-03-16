import { CopyIcon, PaperPlaneIcon } from "@radix-ui/react-icons";
import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useAuth } from "../utils/useAuth";

export default function LinkBundles() {
  const { user } = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "recentObjects",
    async () => {
      const response = await axios.get(`${url}/link_bundles`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  if (isLoading) {
    return <LoadingMessage message="Summoning link bundles" />;
  }

  if (error) {
    return (
      <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />
    );
  }

  return (
    <Layout>
      {data.data ? (
        <div className="m-8 grid grid-cols-4 gap-4">
          {data.data.map((bundle) => (
            <Link
              key={bundle.id}
              href={`linkBundle/${bundle.id}`}
              className="block space-y-2 rounded-md border p-4 shadow-sm hover:bg-gray-100"
            >
              <div className="flex justify-between">
                <p className="text-lg font-semibold">{bundle.title}</p>
                {/* <p>{bundle.totalLinksCount}</p> */}
              </div>
              <p className="text-sm">{bundle.description}</p>
              {/* <div>{bundle.recentLinks.map(<p>{link.title}</p>)}</div> */}
              <div className="flex justify-end space-x-4">
                <CopyIcon />
                <PaperPlaneIcon />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center">
          <p>
            `Shoot! You don&apost have any link bundles yet. Click below to find
            out how to make your first link bundle.`
          </p>
          <button>See guide</button>
        </div>
      )}
    </Layout>
  );
}
