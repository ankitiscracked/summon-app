import { useRouter } from "next/router";
import { useContext } from "react";
import Layout from "../components/Layout";
import LoadingMessage from "../components/messages/LoadingMessage";
import ResultHeader from "../components/search/ResultHeader";
import Results from "../components/search/Results";
import {
  UserPreferenceContext,
  useApiQuery,
  useAppliedFilters,
} from "../utils/renderUtils";
import { useAuth } from "../utils/useAuth";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import { Link } from "../utils/types/linkTypes";
import { Session } from "../utils/types/sessionTypes";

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
              ? "ml-[240px] px-16"
              : "ml-0 px-24"
          } mt-16 flex flex-col 2xl:px-48`}
        >
          <ResultHeader filters={filters} />
          {data && <Results results={data} />}
        </div>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <p className="text-2xl font-bold italic text-slate-700">
            <LoadingMessage itemTitle="search results" />
          </p>
        </div>
      )}
    </>
  );
}

export default function Search() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <SearchResults />
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
