import axios from "axios";
import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { useQuery } from "react-query";
import { useAuth } from "../../utils/useAuth";
import BottomActionNavigation from "../common/BottomActionNavigation";
import Fallback from "../common/Fallback";
import RecentLinks from "../links/RecentLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import RecentSessions from "../sessions/RecentSessions";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";

export default function RecentsTab() {
  const { user } = useAuth();

  const [checkedItems, setCheckedItems] = useState();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "recentItems",
    async () => {
      const response = await axios.get(`${url}/recent/objects`, {
        headers: { idToken: await user.getIdToken(true) },
      });
      return response.data;
    },
    {
      enabled: !!user,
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
        <div>
          <div className="mt-6 grid grid-cols-2 gap-16">
            <ErrorBoundary fallback={Fallback}>
              <RecentLinks links={data.recentLinks} heading="Recent Links" />
            </ErrorBoundary>

            <ErrorBoundary fallback={Fallback}>
              <RecentSessions
                sessions={data.recentSessions}
                heading="Recent Sessions"
              />
            </ErrorBoundary>

            <ErrorBoundary fallback={Fallback}>
              <RecentTopics
                topics={data.recentTopics}
                heading="Recent Topics"
              />
            </ErrorBoundary>

            <ErrorBoundary fallback={Fallback}>
              <RecentTags tags={data.recentTags} heading="Recent Tags" />
            </ErrorBoundary>
          </div>

          {checkedItems &&
            checkedItems.length > 1 &&
            createPortal(
              <BottomActionNavigation itemIds={checkedItems} />,
              document.body
            )}
        </div>
      )}
    </>
  );
}
