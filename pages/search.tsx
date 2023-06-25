import { TargetIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/router";
import Layout from "../components/Layout";
import Results from "../components/search/Results";
import { useApiQuery, useAppliedFilters } from "../utils/renderUtils";
import { Link, Session } from "../utils/types";
import { HashtagIcon } from "@heroicons/react/24/outline";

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
            <div className="mt-16 flex w-3/5 flex-col">
              <div className="">
                {filters[0].type === "Topic" && (
                  <div className="flex items-center space-x-2">
                    <span className="text-grey-800 text-2xl font-semibold">
                      Links under
                    </span>
                    <div className="flex items-center space-x-2 rounded-md bg-orange-100 px-3 py-0.5 text-amber-800">
                      <TargetIcon />
                      <p className="text-xl font-semibold">
                        {filters[0].value.title}
                      </p>
                    </div>
                  </div>
                )}

                {filters[0].type === "Tag" && (
                  <div className="flex items-center space-x-2">
                    <span className="text-grey-800 text-2xl font-semibold">
                      Links and Sessions under
                    </span>
                    <div className="flex items-center space-x-2 rounded-md bg-orange-100 px-3 py-0.5 text-amber-800">
                      <HashtagIcon />
                      <p className="text-xl font-semibold">
                        {filters[0].value.title}
                      </p>
                    </div>
                  </div>
                )}
                {/* {data && <Filters filterMetadata={data.filterMetadata} />} */}
              </div>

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
