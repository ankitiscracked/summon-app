import { async } from "@firebase/util";
import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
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
    <>
      {linkBundle ? (
        <div className="flex items-center justify-center">
          <div className="mt-12 flex w-1/2 flex-col space-y-2 rounded-md border p-12 shadow">
            <p className="text-lg font-bold text-gray-700">
              {linkBundle.title}
            </p>
            <p className="italic">{linkBundle.description}</p>
            <p className="text-md font-semibold">Links</p>
            <div className="flex flex-col space-y-2 divide-y border p-4">
              {linkBundle.links.data.map((link) => (
                <div key={link.id}>
                  <p>{link.title}</p>
                  <a
                    href={link.url}
                    target="_blank"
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
    </>
  );
};
