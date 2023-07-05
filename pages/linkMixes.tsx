import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useApiQuery } from "../utils/renderUtils";
import { LinkMix, LinkMixesResult } from "../utils/types";

export default function LinkMixes() {
  const { data, error, isLoading } = useApiQuery<LinkMixesResult>(
    ["linkMixes"],
    "/linkmixes"
  );

  if (isLoading) {
    <LoadingMessage itemTitle="link mixes" />;
  }

  if (error) {
    <ErrorMessage itemTitle="link mixes" />;
  }
  return (
    <Layout>
      <div>
        <h1 className="text-2xl text-gray-800">You link mixes!</h1>
        <div className="mt-5">
          <h3>Recent mixes</h3>
          <div className="flex space-x-5">
            {data &&
              data.recent &&
              data.recent.map((mix) => (
                <div>
                  <p className="text-xl font-bold">{mix.title}</p>
                  <p className="text-gray-600">{mix.description}</p>
                  <p className="text-sm text-gray-500">
                    {mix.links.length} links
                  </p>
                </div>
              ))}
          </div>
        </div>

        <div className="mt-5">
          <h3>Lest frequently used</h3>
          <div className="grid grid-cols-5">
            {data &&
              data.rest &&
              data.rest.map((mix) => (
                <div>
                  <div>
                    <p className="text-xl font-bold">{mix.title}</p>
                    <p className="text-gray-600">{mix.description}</p>
                    <p className="text-sm text-gray-500">
                      {mix.links.length} links
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
