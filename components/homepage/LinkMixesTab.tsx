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

function EmptyState() {
  return (
    <div className="mt-32 flex flex-col items-start px-32 ">
      <span className="text-lg font-semibold text-amber-900">
        Here&#39;s how to get started with{" "}
        <a
          className="underline"
          href="https://www.notion.so/What-are-link-mixes-4758b37bfb6447bf99f985f004ae8bf5?pvs=4"
          target="_blank"
          rel="noreferrer"
        >
          link mixes
        </a>
      </span>

      <div className="mt-8 flex flex-col gap-8">
        <div>
          <span className="block w-max rounded-sm bg-orange-50 p-1 font-semibold text-amber-800">
            1. Use the{" "}
            <a
              href="https://chrome.google.com/webstore/detail/summon-web-extension/hipmnjjhemkdolbgomcokmliedadkocn"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              extension
            </a>
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While saving the current webpage link, search for any existing link
            mix from the select box or create a new one with the entered search
            query. If you select an existing link mix, the link will be saved
            into it. Otherwise, a new link mix will be created with that link as
            the sole item.
          </span>
        </div>

        <div>
          <span className="block w-max rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            2. Use the telegram bot
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While saving any link, you can choose a link mix for that link to
            save into. <br />
            You can also create a link mix with the{" "}
            <span className="rounded-md bg-amber-100 px-1 py-0.5 font-mono text-xs text-orange-900">
              /createlinkmix
            </span>{" "}
            bot command by providing a title and an optional description.
          </span>
        </div>

        <div>
          <span className="block w-max rounded-sm bg-orange-50 px-2 py-1 font-semibold text-amber-800">
            3. Use link actions
          </span>
          <span className="mt-4 text-sm text-gray-700">
            While selecting links, use the option to add them to an existing
            link mix or a new one. <br />
            If you select an existing link mix, the links will be saved into it.
            Otherwise, a new link mix will be created with those links.
          </span>
        </div>
      </div>
    </div>
  );
}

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
    "/linkmixes/homepage"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="link mixes" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="link mixes" />;
  }

  return (
    <>
      {data && !_.isEmpty(data?.top) && !_.isEmpty(data?.recent) ? (
        <div>
          <section className="mt-4 lg:mt-8">
            <TopMixes mixes={data.top} />
          </section>

          <section className="mt-8 lg:mt-16">
            <RecentMixes mixes={data.recent} />
          </section>
        </div>
      ) : (
        <EmptyState />
      )}
    </>
  );
}
