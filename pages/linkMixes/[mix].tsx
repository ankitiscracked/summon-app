import _ from "lodash";
import { useRouter } from "next/router";
import LoadingMessage from "../../components/messages/LoadingMessage";
import { useApiQuery, useContextItems } from "../../utils/renderUtils";
import { LinkMix } from "../../utils/types";
import Layout from "../../components/Layout";
import { GridIcon } from "@radix-ui/react-icons";
import GridItem from "../../components/search/GridItem";

export default function SingleLinkMix() {
  const router = useRouter();
  const mixId = router.query.mix;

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
        <Layout>
          <div className="flex flex-col items-center bg-orange-50 py-32">
            <div className="w-2/3 ">
              <div>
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
        </Layout>
      )}
    </>
  );
}
