import axios from "axios";
import { useQuery } from "react-query";
import RecentLinks from "../links/RecentLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import RecentSessions from "../sessions/RecentSessions";
import { useAuth } from "../../utils/useAuth";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";

export default function RecentsTab() {
  const auth = useAuth();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "recentObjects",
    async () => {
      const idToken = await auth.user.getIdToken(true);
      const response = await axios.get(`${url}/recent/objects`, {
        headers: { idToken: idToken },
      });
      return response.data;
    }
  );

  if (isLoading) {
    return (
      <LoadingMessage message="Summoning recent links, sessions, projects and notes" />
    );
  }

  if (error) {
    return (
      <ErrorMessage message="Couldn't summon the goodies. We are looking into the issue." />
    );
  }

  return (
    <>
      {data && (
        <div className="mt-8 grid grid-cols-2 gap-4">
          {data.recentLinks && (
            <RecentLinks links={data.recentLinks.data} heading="Recent Links" />
          )}
          {data.recentSessions && (
            <RecentSessions
              sessions={data.recentSessions.data}
              heading="Recent Sessions"
            />
          )}
          {data.recentTopics && (
            <RecentTopics
              topics={data.recentTopics.data}
              heading="Recent Topics"
            />
          )}
          {data.recentTags && (
            <RecentTags tags={data.recentTags.data} heading="Recent Tags" />
          )}
        </div>
      )}
    </>
  );
}
