import Link from "next/link";
import { useRouter } from "next/router";
import { useContext } from "react";
import Layout from "../components/Layout";
import SummonImage from "../components/common/SummonImage";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { UserPreferenceContext, useApiQuery } from "../utils/renderUtils";
import { LinkMix, LinkMixesResult } from "../utils/types/linkTypes";
import { useAuth } from "../utils/useAuth";
import LoadingImage from "../components/common/LoadingImage";
import _ from "lodash";
import { EyeClosedIcon } from "@radix-ui/react-icons";
import DeleteItemAlert from "../components/streams/DeleteItemAlert";
import { LINKMIX } from "../utils/constants";

function MixCard({ mix }: { mix: LinkMix }) {
  const { data, error, isLoading } = useApiQuery<{ coverImageUrl: string }>(
    [`${mix.id}`, "cover_image"],
    `/linkmixes/${mix.id}/cover_image`
  );

  // if (isLoading) {
  //   return <LoadingImage />;
  // }
  return (
    <div className="group relative rounded-lg border bg-amber-50 shadow-sm">
      <Link
        className=""
        key={mix.id}
        href={{
          pathname: "/linkMixes/[mix]",
          query: { mix: mix.id },
        }}
      >
        <SummonImage imageUrl={data?.coverImageUrl} aspectRatio={16 / 9} />
        <div className="px-4 py-2">
          <p className="text-xl font-bold text-amber-800">{mix.title}</p>
          <p className="text-sm text-gray-500">{mix.description}</p>
          <p className="text- mt-4 text-gray-500">{mix.totalLinks} links</p>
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
      <h3 className="text-2xl font-semibold text-gray-700">Top mixes</h3>
      <div className="mt-4 grid grid-cols-5 gap-4">
        {mixes && mixes.map((mix) => <MixCard mix={mix} key={mix.id} />)}
      </div>
    </>
  );
}

function RecentMixes({ mixes }: { mixes: LinkMix[] }) {
  return (
    <>
      <h3 className="text-2xl font-semibold text-gray-700">Recent mixes</h3>
      <div className="mt-4 grid grid-cols-5 gap-4">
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
      {!_.isEmpty(data?.top) && !_.isEmpty(data?.recent) ? (
        <div
          className={`${
            userPreferences && userPreferences.sidebarVisible
              ? "ml-[240px] px-16"
              : "ml-0 px-24"
          } mt-16 flex flex-col 2xl:px-48`}
        >
          <h1 className="text-3xl font-bold text-amber-800">Your link mixes</h1>
          <div className="mt-8">
            <TopMixes mixes={data.top} />
          </div>

          <div className="mt-16">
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
  );
}

export default function LinkMixes() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <LinkMixesResult />
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
