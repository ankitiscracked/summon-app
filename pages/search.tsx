import { useRouter } from "next/router";
import Layout from "../components/Layout";
import LoadingMessage from "../components/messages/LoadingMessage";
import ResultHeader from "../components/search/ResultHeader";
import Results from "../components/search/Results";
import {
  UserPreferenceContext,
  useApiQuery,
  useAppliedFilters,
} from "../utils/renderUtils";
import { Link, Session } from "../utils/types";
import { useContext } from "react";
import { SIDEBAR_VISIBLE } from "../utils/constants";

export default function Search() {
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
        <Layout>
          <div
            className={`${
              userPreferences && userPreferences[SIDEBAR_VISIBLE]
                ? "ml-[260px] px-16"
                : "ml-0 px-24"
            } mt-16 flex flex-col 2xl:px-48`}
          >
            <ResultHeader filters={filters} />
            {data && <Results results={data} />}
          </div>
        </Layout>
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
