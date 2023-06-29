import { useRouter } from "next/router";
import Layout from "../components/Layout";
import ResultHeader from "../components/search/ResultHeader";
import Results from "../components/search/Results";
import {
  UserPreferenceContext,
  useApiQuery,
  useAppliedFilters,
} from "../utils/renderUtils";
import { Link, Session } from "../utils/types";
import { useContext } from "react";
import { GRID_VIEW, SEARCH_RESULT_ITEM_VIEW } from "../utils/constants";

export default function Search() {
  const router = useRouter();
  const filters = useAppliedFilters();

  const { data } = useApiQuery<Array<Link | Session>>(
    ["search", router.query],
    "/search",
    { payload: { filters: filters } }
  );

  const userPreferences = useContext(UserPreferenceContext);

  return (
    <>
      {data ? (
        <Layout>
          <div className="flex w-full items-center justify-center">
            <div className={`mx-24 mt-16 flex flex-col 2xl:mx-48`}>
              <ResultHeader filters={filters} />
              {data && <Results results={data} />}
            </div>
          </div>
        </Layout>
      ) : (
        <div className="flex h-screen items-center justify-center">
          <p className="text-2xl font-bold italic text-slate-700">
            Summoning results ...
          </p>
        </div>
      )}
    </>
  );
}
