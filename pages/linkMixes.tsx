import _ from "lodash";
import Link from "next/link";
import { useContext } from "react";
import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { UserPreferenceContext, useApiQuery } from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import { LinkMixesResult } from "../utils/types/linkTypes";
import { useRouter } from "next/router";
import SummonImage from "../components/common/SummonImage";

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
    <div
      className={`${
        userPreferences && userPreferences.sidebarVisible
          ? "ml-[240px] px-16"
          : "ml-0 px-24"
      } mt-16 flex flex-col 2xl:px-48`}
    >
      <h1 className="text-3xl font-bold text-amber-800">Your link mixes</h1>
      <div className="mt-8">
        <h3 className="text-2xl font-semibold text-gray-700">Recent mixes</h3>
        <div className="mt-4 grid grid-cols-5 gap-4">
          {data &&
            data.recent &&
            data.recent.map((mix) => {
              const mixImageUrl = _.sample(mix.links).metadata?.image;
              return (
                <Link
                  className="rounded-lg border bg-amber-50 shadow-sm"
                  key={mix.id}
                  href={{
                    pathname: "/linkMixes/[mix]",
                    query: { mix: mix.id },
                  }}
                >
                  <SummonImage imageUrl={mixImageUrl} aspectRatio={16 / 9} />
                  <div className="px-4 py-2">
                    <p className="text-xl font-bold text-amber-800">
                      {mix.title}
                    </p>
                    <p className="text-sm text-gray-500">{mix.description}</p>
                    <p className="text- mt-4 text-gray-500">
                      {mix.links?.length} links
                    </p>
                  </div>
                </Link>
              );
            })}
        </div>
      </div>

      <div className="mt-16">
        <h3 className="text-2xl font-semibold text-gray-700">
          Least frequently used
        </h3>
        <div className="grid grid-cols-5">
          {data &&
            data.rest &&
            data.rest.map((mix) => (
              <div key={mix.id}>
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
