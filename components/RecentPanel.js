import axios from "axios";
import { useQuery } from "react-query";
import { useAuth } from "../utils/useAuth";
import RecentLinksList from "./links/RecentLinksList";
import ErrorMessage from "./messages/ErrorMessage";
import LoadingMessage from "./messages/LoadingMessage";
import RecentTagsList from "./RecentTagsList";
import RecentTopicsList from "./RecentTopicsList";
import RecentSessionsList from "./sessions/RecentSessionsList";

export default function RecentsPanel() {
  const auth = useAuth;
  //todo: get the firebase idToken here and send with the request

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data, status } = useQuery(
    "recentObjects",
    async () => {
      const response = await axios.get(`${url}/recent/objects`);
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
      <div className="mt-8 grid grid-cols-2 gap-4">
        <RecentLinksList links={data.recentLinks.data} heading="Recent Links" />
        <RecentSessionsList
          sessions={data.recentSessions.data}
          heading="Recent Sessions"
        />
        <RecentTopicsList
          topics={data.recentTopics.data}
          heading="Recent Topics"
        />
        <RecentTagsList tags={data.recentTags.data} heading="Recent Tags" />
      </div>
    </>
  );
}
