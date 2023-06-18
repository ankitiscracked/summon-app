import { useRouter } from "next/router";
import Layout from "../components/Layout";
import Filters from "../components/search/Filters";
import Results from "../components/search/Results";
import { useApiQuery, useAppliedFilters } from "../utils/renderUtils";
import { SearchResult } from "../utils/types";

export default function Search() {
  const router = useRouter();
  const filters = useAppliedFilters();

  const { data } = useApiQuery<SearchResult>(
    ["search", router.query],
    "/search",
    { payload: { filters: filters } }
  );

  return (
    <>
      {data ? (
        <Layout>
          <div className="flex w-full items-center justify-center">
            <div className="mt-16 flex w-3/5 flex-col">
              <div className="">
                <h1 className="text-2xl font-bold text-gray-700">
                  Links and Sessions
                </h1>
                {data && <Filters filterMetadata={data.filterMetadata} />}
              </div>

              {data && <Results results={data.data} />}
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
