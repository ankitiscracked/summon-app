import { EyeClosedIcon } from "@radix-ui/react-icons";
import _ from "lodash";
import Link from "next/link";
import { useContext } from "react";
import { LINKMIX } from "../../utils/constants";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";
import { LinkMix, LinkMixesResult } from "../../utils/types/linkTypes";
import SummonImage from "../common/SummonImage";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import DeleteItemAlert from "../streams/DeleteItemAlert";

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
          pathname: "/linkmixes/[mix]",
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
            <span className="text-[10px] text-gray-600 lg:text-sm">
              {mix.totalLinks} links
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
      <span className="text-md font-semibold text-gray-800">Top mixes</span>
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-8">
        {mixes && mixes.map((mix) => <MixCard mix={mix} key={mix.id} />)}
      </div>
    </>
  );
}

function RecentMixes({ mixes }: { mixes: LinkMix[] }) {
  return (
    <>
      <h3 className="text-md font-semibold text-gray-700">Recent mixes</h3>
      <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-5 lg:gap-8">
        {mixes && mixes.map((mix) => <MixCard mix={mix} key={mix.id} />)}
      </div>
    </>
  );
}

export default function LinkMixesTab() {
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
            <div>
              <section className="mt-4 lg:mt-8">
                <TopMixes mixes={data.top} />
              </section>

              <section className="mt-8 lg:mt-16">
                <RecentMixes mixes={data.recent} />
              </section>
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
