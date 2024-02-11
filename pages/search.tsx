import { useRouter } from "next/router";
import { useContext } from "react";
import Layout from "../components/Layout";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import LoadingMessage from "../components/messages/LoadingMessage";
import ResultHeader from "../components/search/ResultHeader";
import Results from "../components/search/Results";
import {
  UserPreferenceContext,
  useApiQuery,
  useAppliedFilters,
} from "../utils/renderUtils";
import { Link } from "../utils/types/linkTypes";
import { Session } from "../utils/types/sessionTypes";
import { useAuth } from "../utils/useAuth";

function SearchResults() {
  const router = useRouter();
  const filters = useAppliedFilters();
  const userPreferences = useContext(UserPreferenceContext);

  const { data } = useApiQuery<Array<Link | Session>>(
    ["search", router.query],
    "/search",
    { payload: { filters: filters } }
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
          <ResultHeader filters={filters} />
          {data && <Results results={data} />}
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
