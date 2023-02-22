import axios from "axios";
import { useQuery } from "react-query";
import RecentLinks from "../links/RecentLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import RecentSessions from "../sessions/RecentSessions";
import { useAuth } from "../../utils/useAuth";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";
import { useContext, useState } from "react";
import BottomActionNavigation from "../common/BottomActionNavigation";
import { ExpandedViewContext } from "../../utils/contexts";

export default function RecentsTab() {
  const auth = useAuth();
  const idToken = auth.user.getIdToken(true);

  const [checkedItems, setCheckedItems] = useState();

  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const { isLoading, error, data } = useQuery(
    "recentItems",
    async () => {
      const response = await axios.get(`${url}/recent/objects`, {
        headers: { idToken: idToken },
      });
      return response.data;
    },
    {
      enabled: !!idToken,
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
            <RecentLinks links={data.recentLinks} heading="Recent Links" />
            <RecentSessions
              sessions={data.recentSessions}
              heading="Recent Sessions"
            />
            <RecentTopics topics={data.recentTopics} heading="Recent Topics" />
            <RecentTags tags={data.recentTags} heading="Recent Tags" />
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
