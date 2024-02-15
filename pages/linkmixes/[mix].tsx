import axios from "axios";
import _ from "lodash";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Layout from "../../components/Layout";
import SummonImage from "../../components/common/SummonImage";
import SummonSplashScreen from "../../components/common/SummonSplashScreen";
import LinkMixContextProvider from "../../components/linkmixes/LinkMixContextProvider";
import LoadingMessage from "../../components/messages/LoadingMessage";
import GridItem from "../../components/search/GridItem";
import { SUMMON_API_BASE } from "../../utils/constants";
import { useInfiniteApiQuery } from "../../utils/renderUtils";
import { LinkMix } from "../../utils/types/linkTypes";
import { useAuth } from "../../utils/useAuth";
import LinkmixLinkItem from "../../components/linkmixes/LinkmixLinkItem";

function PublishContainer({ mix }: { mix: LinkMix }) {
  const { user } = useAuth();

  const [isPublishing, setIsPublishing] = useState(false);
  const [publishUrl, setPublishUrl] = useState();

  async function publishMix(publish: boolean) {
    setIsPublishing(true);
    try {
      const response = await axios.put(
        `${SUMMON_API_BASE}/linkmixes/${mix.id}/${
          publish ? "publish" : "unpublish"
        }`,
        {},
        { headers: { idToken: await user.getIdToken() } }
      );

      publish ? setPublishUrl(response.data.publishUrl) : setPublishUrl(null);
    } catch (error) {
      console.log(error);
    } finally {
      setIsPublishing(false);
    }
  }

  return (
    <div className="w-full">
      {publishUrl || mix.published ? (
        <div className="flex flex-col justify-center gap-4">
          <div className="rounded-md bg-orange-100 px-2 py-1">
            <span className="text-xs text-gray-700">Published at </span>
            <a
              href={
                publishUrl ??
                `http://localhost:3000/public/streams/${mix.publishedUuid}`
              }
              target="_blank"
              rel="noreferrer"
              className="text-xs text-blue-700"
            >
              {publishUrl ??
                `http://localhost:3000/public/streams/${mix.publishedUuid}`}
            </a>
          </div>

          <button
            disabled={isPublishing}
            onClick={() => publishMix(false)}
            className="max-w-fit rounded-md border bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
          >
            {isPublishing ? "Unpublishing..." : "Unpublish"}
          </button>
        </div>
      ) : (
        <button
          disabled={isPublishing}
          onClick={() => publishMix(true)}
          className="max-w-fit rounded-md border border-amber-700 bg-orange-50 px-2 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          {isPublishing ? "Publishing..." : "Publish"}
        </button>
      )}
    </div>
  );
}

function Header({ mix }: { mix: LinkMix }) {
  const [headerImageUrl, setHeaderImageUrl] = useState<string>();

  useEffect(() => {
    if (mix) {
      const linksWithImage = mix.links.filter(
        (link) => !_.isEmpty(link?.metadata?.image)
      );
      const coverImageUrl = _.sample(linksWithImage)?.metadata?.image;
      setHeaderImageUrl(coverImageUrl);
    }
  }, [mix]);

  return (
    <div className="flex w-3/4 justify-between rounded-lg border border-amber-600 bg-amber-50 shadow-sm">
      <div className="flex w-[40%] flex-col px-4 pt-2 lg:p-4">
        <div className="flex-1">
          <p className="text-lg font-bold text-amber-800 lg:text-3xl">
            {mix.title}
          </p>
          <p className="mt-4 text-gray-500">{mix.description}</p>
        </div>
        <PublishContainer mix={mix} />
      </div>
      <div className="w-[60%]">
        <SummonImage
          imageUrl={headerImageUrl}
          aspectRatio={16 / 9}
          rounded="rounded-r-md"
        />
      </div>
    </div>
  );
}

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
          <Header mix={data.pages[0]} />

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
