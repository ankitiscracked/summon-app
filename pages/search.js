import axios from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import ItemDropdown from "../components/search/ItemDropdowm";
import { useAuth } from "../utils/useAuth";

export default function Search() {
  const { user } = useAuth();
  const router = useRouter();
  const [idToken, setIdToken] = useState();

  useEffect(() => {
    if (user) {
      setIdToken(user.getIdToken(true));
    }
  }, [user]);

  console.log("query: ", JSON.stringify(router.query));

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    ["search", router.query.tag],
    async () => {
      const response = await axios.get(
        `${url}/search?tag=${router.query.tag}`,
        {
          headers: { idToken: idToken },
        }
      );
      return response.data;
    },
    {
      enabled: !!idToken,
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
                <div className="mt-4 flex">
                  <ItemDropdown />
                </div>
              </div>

              {data && (
                <div className="mt-8 mb-32 flex flex-col divide-y">
                  {data.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-md p-2 hover:bg-slate-200"
                    >
                      <p>{item.title}</p>
                    </div>
                  ))}
                </div>
              )}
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
