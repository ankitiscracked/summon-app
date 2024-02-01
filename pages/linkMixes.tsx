import { EyeClosedIcon } from "@radix-ui/react-icons";
import _ from "lodash";
import Link from "next/link";
import { useContext } from "react";
import Layout from "../components/Layout";
import SummonImage from "../components/common/SummonImage";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import DeleteItemAlert from "../components/streams/DeleteItemAlert";
import { LINKMIX } from "../utils/constants";
import { useRedirectToHome } from "../utils/hooks";
import { UserPreferenceContext, useApiQuery } from "../utils/renderUtils";
import { LinkMix, LinkMixesResult } from "../utils/types/linkTypes";
import SummonSplashScreen from "../components/common/SummonSplashScreen";

function MixCard({ mix }: { mix: LinkMix }) {
  const { data, error, isLoading } = useApiQuery<{ coverImageUrl: string }>(
    [`${mix.id}`, "cover_image"],
    `/linkmixes/${mix.id}/cover_image`
  );

  // if (isLoading) {
  //   return <LoadingImage />;
  // }
  return (
    <div className="group relative rounded-md border bg-amber-50 shadow-sm">
      <Link
        className=""
        key={mix.id}
        href={{
          pathname: "/linkMixes/[mix]",
          query: { mix: mix.id },
        }}
      >
        <SummonImage
          imageUrl={data?.coverImageUrl}
          aspectRatio={16 / 9}
          rounded="rounded-t-md"
        />
        <div className="flex flex-col space-y-2 p-2 lg:px-4">
          <span className="text-sm font-bold text-amber-800 lg:text-xl">
            {mix.title}
          </span>
          {mix.description && (
            <span className="text-xs text-gray-500">{mix.description}</span>
          )}
          {mix.totalLinks > 0 ? (
            <span className="text-[10px] text-gray-500">
              ${mix.totalLinks} links
            </span>
          ) : (
            <span className="text-xs italic text-gray-500">
              Start adding links
            </span>
          )}
        </div>
      </Link>

      <DeleteItemAlert
        itemId={mix.id}
        itemType={LINKMIX}
        queryKey={["linkMixes"]}
      />
    </div>
  );
}

function TopMixes({ mixes }: { mixes: LinkMix[] }) {
  return (
    <>
      <h3 className="text-base font-semibold text-gray-700 lg:text-2xl">
        Top mixes
      </h3>
      <div className="mt-2 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {mixes && mixes.map((mix) => <MixCard mix={mix} key={mix.id} />)}
      </div>
    </>
  );
}

function RecentMixes({ mixes }: { mixes: LinkMix[] }) {
  return (
    <>
      <h3 className="text-base font-semibold text-gray-700 lg:text-2xl">
        Recent mixes
      </h3>
      <div className="mt-2 grid grid-cols-2 gap-4 lg:grid-cols-5">
        {mixes && mixes.map((mix) => <MixCard mix={mix} key={mix.id} />)}
      </div>
    </>
  );
}

function LinkMixesResult() {
  const userPreferences = useContext(UserPreferenceContext);

  const { data, error, isLoading } = useApiQuery<LinkMixesResult>(
    ["linkMixes"],
    "/linkmixes/sections"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="link mixes" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="link mixes" />;
  }

  return (
    <>
      {data && (
        <>
          {!_.isEmpty(data?.top) && !_.isEmpty(data?.recent) ? (
            <div className="flex flex-col p-4 lg:mt-16 lg:px-24 2xl:px-48">
              <h1 className="text-lg font-bold text-amber-800 lg:text-3xl">
                Your link mixes
              </h1>
              <div className="mt-4 lg:mt-8">
                <TopMixes mixes={data.top} />
              </div>

              <div className="mt-8 lg:mt-16">
                <RecentMixes mixes={data.recent} />
              </div>
            </div>
          ) : (
            <div className="flex h-[100vh] flex-col items-center justify-center">
              <span className="block text-xl font-semibold text-amber-700">
                You haven&apos;t created any link mixes yet
              </span>
              <EyeClosedIcon className="h-32 w-32 text-amber-900/60" />
              <span className="mt-4 text-sm font-normal text-amber-900/60">
                You can create a link mix by selecting existing{" "}
                <Link href={"links"} className="font-semibold text-blue-500">
                  links
                </Link>{" "}
                or by creating one while saving a new link from the{" "}
                <a
                  href="https://chrome.google.com/webstore/detail/summon-web-extension/hipmnjjhemkdolbgomcokmliedadkocn"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 font-semibold text-blue-500"
                >
                  extension
                </a>
              </span>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default function LinkMixes() {
  useRedirectToHome(<SummonSplashScreen />);

  return (
    <Layout>
      <LinkMixesResult />
    </Layout>
  );
}
