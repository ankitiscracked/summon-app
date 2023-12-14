import axios from "axios";
import Link from "next/link";
import { useQuery } from "react-query";
import Layout from "../components/Layout";
import ErrorMessage from "../components/messages/ErrorMessage";
import LoadingMessage from "../components/messages/LoadingMessage";
import { useAuth } from "../utils/useAuth";
import { UserPreferenceContext } from "../utils/renderUtils";
import { useContext } from "react";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import { useRouter } from "next/router";

function TopicsResult() {
  const { user } = useAuth();
  const userPreferences = useContext(UserPreferenceContext);

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "topics",
    async () => {
      const response = await axios.get(`${url}/topics/grouped`, {
        headers: {
          idToken: await user.getIdToken(true),
        },
      });
      return response.data;
    },
    {
      enabled: !!user,
    }
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="topics" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="topics" />;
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
            data.map((topicGroup, index) => (
              <div key={index} className="rounded border px-4 py-2">
                <p className="text-md font-semibold">{topicGroup.alphabet}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {topicGroup.topics.map((topic) => (
                    <Link
                      key={topic.title}
                      href={`/search?filter=${encodeURIComponent(
                        JSON.stringify({
                          type: "Topic",
                          value: { title: `${topic.title}` },
                        })
                      )}`}
                      className="inline-block rounded-md bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-800"
                      style={{
                        backgroundColor: topic.bgColor,
                        color: topic.fgColor,
                      }}
                    >
                      {topic.title}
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

export default function Topics() {
  const { user, loggedOut } = useAuth();
  const router = useRouter();

  if (loggedOut) router.push("/");

  return (
    <>
      {user ? (
        <Layout>
          <TopicsResult />
        </Layout>
      ) : (
        <SummonSplashScreen />
      )}
    </>
  );
}
