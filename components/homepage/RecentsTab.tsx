import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/hooks";
import {
  Link,
  RecentItems,
  Session,
  TagItem,
  Topic,
  TopicItem,
} from "../../utils/types";
import Fallback from "../common/Fallback";
import LinkItem from "../links/LinkItem";
import RecentLinks from "../links/RecentLinks";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import RecentSessions from "../sessions/RecentSessions";
import SessionItem from "../sessions/SessionItem";
import RecentItemsWidget from "./RecentItemsWidget";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";

export default function RecentsTab() {
  const { isLoading, error, data } = useApiQuery<RecentItems>(
    "recentItems",
    "/recent/objects"
  );

  if (isLoading) {
    return <LoadingMessage itemTitle="recent" />;
  }

  if (error) {
    return <ErrorMessage itemTitle="recent" />;
  }

  return (
    <>
      {data && (
        <div>
          <div className="mt-6 grid grid-cols-2 gap-16">
            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentItemsWidget
                items={data.links}
                itemTitle="Recent Links"
                render={(links) =>
                  links.map((l) => (
                    <LinkItem link={l as Link} padding={3} key={l.id} />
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
                  <RecentTopics topics={topics as TopicItem[]} />
                )}
              />
            </ErrorBoundary>

            <ErrorBoundary FallbackComponent={Fallback}>
              <RecentItemsWidget
                items={data.tags}
                itemTitle="Recent Tags"
                render={(tags) =>
                  tags.map((l) => <RecentTags tags={tags as TagItem[]} />)
                }
              />
            </ErrorBoundary>
          </div>
        </div>
      )}
    </>
  );
}
