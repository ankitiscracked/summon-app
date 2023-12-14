import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useAuth } from "../utils/useAuth";
import { useContext } from "react";
import { UserPreferenceContext } from "../utils/renderUtils";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import { useRouter } from "next/router";

function TagsResult() {
  const { user } = useAuth();
  const userPreferences = useContext(UserPreferenceContext);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "tags",
    async () => {
      const response = await axios.get(`${url}/tags/grouped`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    { enabled: !!user }
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="tags" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="tags" />;
  }

  return (
    <>
      {user && (
        <div
          className={`${
            userPreferences && userPreferences.sidebarVisible
              ? "ml-[240px]"
              : "ml-0"
          } grid grid-cols-5 gap-4 p-8`}
        >
          {data &&
            data.map((tagGroup, index) => (
              <div key={index} className="rounded border py-2 px-4">
                <p className="text-lg font-semibold">{tagGroup.alphabet}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {tagGroup.tags.map((tag) => (
                    <Link
                      key={tag.title}
                      href={`/search?filter=${encodeURIComponent(
                        JSON.stringify({
                          type: "Tag",
                          value: { title: `${tag.title}` },
                        })
                      )}`}
                      className="inline-block rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800"
                      style={{
                        backgroundColor: tag.bgColor,
                        color: tag.fgColor,
                      }}
                    >
                      {tag.title}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </>
  );
}

export default function Tags() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <TagsResult />
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
