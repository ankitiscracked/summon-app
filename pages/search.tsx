import { useRouter } from "next/router";
import Layout from "../components/Layout";
import LoadingMessage from "../components/messages/LoadingMessage";
import ResultHeader from "../components/search/ResultHeader";
import Results from "../components/search/Results";
import { useApiQuery, useAppliedFilters } from "../utils/renderUtils";
import { Link, Session } from "../utils/types";

export default function Search() {
  const router = useRouter();
  const filters = useAppliedFilters();

  const { data } = useApiQuery<Array<Link | Session>>(
    ["search", router.query],
    "/search",
    { payload: { filters: filters } }
  );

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
            <LoadingMessage itemTitle="search results" />
          </p>
        </div>
      )}
    </>
  );
}
