import axios from "axios";
import { useRouter } from "next/router";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import Filters from "../components/search/Filters";
import Results from "../components/search/Results";
import { useAuth } from "../utils/useAuth";

export default function Search() {
  const { user } = useAuth();
  const router = useRouter();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["search", router.query],
    async () => {
      let filters;
      if (Array.isArray(router.query.filter)) {
        filters = router.query.filter.map((f) => JSON.parse(f));
      } else {
        filters = Array.of(JSON.parse(router.query.filter));
      }

      const response = await axios.post(
        `${url}/search`,
        { filters: filters },
        {
          headers: { idToken: await user.getIdToken(true) },
        }
      );

      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  return (
    <>
      {user ? (
        <Layout>
          <div className="flex w-full items-center justify-center">
            <div className="mt-16 flex w-3/5 flex-col">
              <div className="">
                <h1 className="text-2xl font-bold text-gray-700">
                  Links and Sessions
                </h1>
                {data && <Filters filterMetadata={data.filterMetadata} />}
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
