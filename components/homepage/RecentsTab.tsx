import { ErrorBoundary } from "react-error-boundary";
import { useApiQuery } from "../../utils/renderUtils";
import {
  Link,
  RecentItems,
  Session,
  TagItem,
  TopicItem,
} from "../../utils/types";
import Fallback from "../common/Fallback";
import ItemsActionBar from "../common/ItemsActionBar";
import LinkItem from "../links/LinkItem";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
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
                render={(tags) => <RecentTags tags={tags as TagItem[]} />}
              />
            </ErrorBoundary>

            <ItemsActionBar />
          </div>
        </div>
      )}
    </>
  );
}
