import { useRouter } from "next/router";
import InfiniteScroll from "react-infinite-scroll-component";
import Layout from "../../components/Layout";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import LinkMixContextProvider from "../../components/linkmixes/LinkMixContextProvider";
import LinkMixHeader from "../../components/linkmixes/LinkMixHeader";
import LinkmixLinkItem from "../../components/linkmixes/LinkmixLinkItem";
import LoadingMessage from "../../components/messages/LoadingMessage";
import { useInfiniteApiQuery } from "../../utils/renderUtils";
import { LinkMix } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";

function SingleMixResult({ mixId }: { mixId: string }) {
  const { user } = useAuth();

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteApiQuery<LinkMix & { nextPage: number }>(
      ["linkmix", mixId],
      `linkMixes/${mixId}`,
      !!mixId && !!user
    );

  if (isFetching && !data) {
    return <LoadingMessage itemTitle="your link mix" />;
  }

  if (error) {
    return <div>error</div>;
  }

  return (
    <>
      {data && (
        <div className="flex flex-col items-center p-4 lg:py-16">
          <LinkMixHeader mix={data.pages[0]} isPublic={false} />

          <div className="mt-8 w-[90%] lg:mt-12">
            <h3 className="tex-lg font-bold text-amber-800 lg:text-xl">
              Links
            </h3>

            <InfiniteScroll
              dataLength={data.pages.length || 0}
              next={fetchNextPage}
              hasMore={hasNextPage}
              loader={
                <div className="mt-4 flex justify-center text-gray-500">
                  <span>Loading more ...</span>
                </div>
              }
              scrollThreshold={0.8}
              endMessage={
                <div className="flex justify-center">
                  <span className="mt-8 text-lg font-semibold text-amber-900/50">
                    {`You've seen all the items`}
                  </span>
                </div>
              }
            >
              <div className="mt-4 columns-2 gap-4 lg:mt-8 lg:columns-[16rem] lg:gap-8">
                {data.pages
                  .flatMap((page) => page.links)
                  ?.map((link) => (
                    <div key={link.id} className="break-inside-avoid-column">
                      <LinkmixLinkItem link={link} showDescription={true} />
                    </div>
                  ))}
              </div>
            </InfiniteScroll>
          </div>
        </div>
      )}
    </>
  );
}

export default function SingleLinkMix() {
  const { isLoading } = useAuth();
  const router = useRouter();
  const mixId = router.query.mix as string;
  if (isLoading) return <SummonSplashScreen />;

  return (
    <Layout>
      <LinkMixContextProvider mixId={mixId}>
        <SingleMixResult mixId={mixId} />
      </LinkMixContextProvider>
    </Layout>
  );
}
