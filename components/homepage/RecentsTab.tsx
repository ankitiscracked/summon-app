import { useContext } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import {
  CommonActionsContext,
  UserPreferenceContext,
  useApiQuery,
} from "../../utils/renderUtils";

import Fallback from "../common/Fallback";
import LinkItem from "../links/LinkItem";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import SessionItem from "../sessions/SessionItem";
import RecentItemsWidget from "./RecentItemsWidget";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";
import { RecentItems, TagItem, TopicItem } from "../../utils/types/commonTypes";
import { Link } from "../../utils/types/linkTypes";
import { Session } from "../../utils/types/sessionTypes";

export default function RecentsTab() {
  const {
    setLinkForNotesAction,
    setEditedSessionAction,
    setSelectedItemsAction: setSelectedItemsActioin,
    setEditedLinkAction,
    functions,
  } = useContext(CommonActionsContext);
  const [isSelected] = functions;
  const { isLoading, error, data } = useApiQuery<RecentItems>(
    "recentItems",
    "/recent/items"
  );

  const userPreferences = useContext(UserPreferenceContext);

  if (isLoading) {
    return <LoadingMessage itemTitle="recent" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="recent" />;
  }

  return (
    <>
      {data && (
        <div className="mt-6 mb-16 grid grid-cols-2 gap-8">
          <ErrorBoundary FallbackComponent={Fallback}>
            <RecentItemsWidget
              items={data.links}
              itemTitle="Recent Links"
              render={(links) =>
                links.map((l) => (
                  <LinkItem
                    link={l as Link}
                    padding={3}
                    key={l.id}
                    setSelectedItems={setSelectedItemsActioin}
                    isSelected={isSelected}
                    setEditedLink={setEditedLinkAction}
                    viewType={userPreferences[HOMEPAGE_ITEM_VIEW]}
                    setLinkForNotes={setLinkForNotesAction}
                  />
                ))
              }
            />
          </ErrorBoundary>

          <ErrorBoundary FallbackComponent={Fallback}>
            <RecentItemsWidget
              items={data.sessions}
              itemTitle="Recent Sessions"
              render={(sessions) =>
                sessions.map((s) => (
                  <SessionItem
                    session={s as Session}
                    padding={3}
                    key={s.id}
                    setSelectedItems={setSelectedItemsActioin}
                    isSelected={isSelected}
                    setEditedSession={setEditedSessionAction}
                    viewType={userPreferences[HOMEPAGE_ITEM_VIEW]}
                  />
                ))
              }
            />
          </ErrorBoundary>

          <ErrorBoundary FallbackComponent={Fallback}>
            <RecentItemsWidget
              items={data.topics}
              itemTitle="Recent Topics"
              render={(topics) => (
                <RecentTopics
                  topics={topics as TopicItem[]}
                  setSelectedItems={setSelectedItemsActioin}
                  isSelected={isSelected}
                />
              )}
            />
          </ErrorBoundary>

          <ErrorBoundary FallbackComponent={Fallback}>
            <RecentItemsWidget
              items={data.tags}
              itemTitle="Recent Tags"
              render={(tags) => (
                <RecentTags
                  tags={tags as TagItem[]}
                  setSelectedItems={setSelectedItemsActioin}
                  isSelected={isSelected}
                />
              )}
            />
          </ErrorBoundary>
        </div>
      )}
    </>
  );
}
