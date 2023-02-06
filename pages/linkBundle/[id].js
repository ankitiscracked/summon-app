import { async } from "@firebase/util";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import Layout from "../../components/Layout";
import LoadingMessage from "../../components/messages/LoadingMessage";

export default () => {
  const [linkBundleId, setLinkBundleId] = useState();
  const [linkBundle, setLinkBundle] = useState();
  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const router = useRouter();

  useEffect(() => {
    if (!router.isReady) return;
    const { id } = router.query;

    const fetchLinkBundle = async (linkBundleId) => {
      const response = await axios.get(`${url}/link_bundles/${linkBundleId}`);
      setLinkBundle(response.data.data);
    };

    fetchLinkBundle(id);
  }, [router.isReady]);

  return (
    <Layout>
      {linkBundle ? (
        <div className="flex items-center justify-center">
          <div className="mt-12 flex w-1/2 flex-col rounded-md border shadow">
            <div className="space-y-2 rounded-t-md bg-gray-800 px-4 pt-2">
              <p className="text-xl font-bold text-white">{linkBundle.title}</p>
              <p className="h-24 p-2 italic text-white">
                {linkBundle.description}
              </p>
            </div>
            <div className="  bg-slate-50 pt-4">
              <p className="pl-4  text-lg font-semibold">Links</p>
            </div>
            <div className="flex flex-col space-y-2 divide-y bg-slate-50 p-4">
              {linkBundle.links.data.map((link) => (
                <div key={link.id}>
                  <p>{link.title}</p>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-mono text-blue-600 hover:text-blue-500"
                  >
                    {link.url}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <LoadingMessage message="Summoning the link bundle.." />
      )}
    </Layout>
  );
};
