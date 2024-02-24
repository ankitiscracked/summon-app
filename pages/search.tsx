import { useRouter } from "next/router";
import { useContext } from "react";
import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import LinkActionsContextProvider from "../components/links/LinkActionsContextProvier";
import LoadingMessage from "../components/messages/LoadingMessage";
import Results from "../components/search/Results";
import {
  UserPreferenceContext,
  useInfiniteApiQuery,
} from "../utils/renderUtils";
import { PagedSearchResults } from "../utils/types/commonTypes";
import { useAuth } from "../utils/useAuth";
import ResultHeader from "../components/search/ResultHeader";

function SearchResults() {
  const { user } = useAuth();
  const router = useRouter();

  const userPreferences = useContext(UserPreferenceContext);
  const searchParams = new URLSearchParams(
    Object.entries(router.query as any)
  ).toString();

  const { data } = useInfiniteApiQuery<PagedSearchResults>(
    ["search", router.query],
    `search`,
    !!router.query && !!user,
    searchParams
  );

  return (
    <>
      {data ? (
        <div
          className={`${
            userPreferences && userPreferences.sidebarVisible
              ? "ml-[240px] px-[2rem]"
              : "ml-0 px-[8rem]"
          } mt-16 flex flex-col 2xl:px-48`}
        >
          <ResultHeader />
          {data && (
            <LinkActionsContextProvider>
              <Results results={data.pages.flatMap((page) => page.items)} />
            </LinkActionsContextProvider>
          )}
        </div>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <LoadingMessage itemTitle="search results" />
        </div>
      )}
    </>
  );
}

export default function Search() {
  const { isLoading } = useAuth();
  if (isLoading) return <SummonSplashScreen />;

  return (
    <Layout>
      <SearchResults />
    </Layout>
  );
}
