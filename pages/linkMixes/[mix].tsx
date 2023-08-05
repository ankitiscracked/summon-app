import _ from "lodash";
import { useRouter } from "next/router";
import Layout from "../../components/Layout";
import LoadingMessage from "../../components/messages/LoadingMessage";
import GridItem from "../../components/search/GridItem";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";
import { LinkMix } from "../../utils/types";
import { useContext } from "react";

function SingleMixResult() {
  const router = useRouter();
  const mixId = router.query.mix;
  const userPreferences = useContext(UserPreferenceContext);

  const { data, error, isLoading } = useApiQuery<LinkMix>(
    ["linkMix", mixId],
    `/linkMixes/${mixId}`
  );

  const mixImageUrl = data && _.sample(data.links).metadata?.image;

  if (isLoading) {
    return <LoadingMessage itemTitle="your link mix" />;
  }

  if (error) {
    return <div>error</div>;
  }
  return (
    <>
      {data && (
        <div className="flex flex-col items-center py-32">
          <div
            className={`${
              userPreferences && userPreferences.sidebarVisible
                ? "ml-[240px]"
                : "ml-0"
            } w-2/3`}
          >
            <div className="rounded-md border border-amber-600">
              <div className="flex rounded-lg bg-amber-50 shadow-sm">
                <div className="w-1/2 p-4">
                  <p className="text-3xl font-bold text-amber-800">
                    {data.title}
                  </p>
                  <p className="mt-4 text-gray-500">{data.description}</p>
                </div>
                <img
                  src={mixImageUrl}
                  alt="Link image"
                  className="w-1/2 rounded-r-lg"
                />
              </div>
              <div>
                <span></span>
                <span></span>
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-bold text-amber-800">Links</h3>
              <div className="mt-8 grid grid-cols-4 gap-8">
                {data.links?.map((link) => (
                  <GridItem item={link} key={link.id} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default function SingleLinkMix() {
  return (
    <Layout>
      <SingleMixResult />
    </Layout>
  );
}
