import { useContext, useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import { UserPreferenceContext, useApiQuery } from "../../utils/renderUtils";
import {
  Link,
  LinkOrSessionArray,
  RecentItems,
  Session,
  TagItem,
  TopicItem,
} from "../../utils/types";
import Fallback from "../common/Fallback";
import ItemsActionBar from "../common/ItemsActionBar";
import LinkDialog from "../common/LinkDialog";
import SessionDialog from "../common/SessionDialog";
import LinkDialogTrigger from "../links/LinkDialogTrigger";
import LinkItem from "../links/LinkItem";
import ErrorMessage from "../messages/ErrorMessage";
import LoadingMessage from "../messages/LoadingMessage";
import SessionItem from "../sessions/SessionItem";
import RecentItemsWidget from "./RecentItemsWidget";
import RecentTags from "./RecentTags";
import RecentTopics from "./RecentTopics";
import { HOMEPAGE_ITEM_VIEW } from "../../utils/constants";
import NotesDialog from "../common/NotesDialog";

export default function RecentsTab() {
  const [linkForNotes, setLinkForNotes] = useState<Link>();
  const [editedLink, setEditedLink] = useState<Link>();
  const [editedSession, setEditedSession] = useState<Session>();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const { isLoading, error, data } = useApiQuery<RecentItems>(
    "recentItems",
    "/recent/items"
  );

  const userPreferences = useContext(UserPreferenceContext);

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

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
                    setSelectedItems={setSelectedItems}
                    isSelected={isSelected}
                    setEditedLink={setEditedLink}
                    viewType={userPreferences[HOMEPAGE_ITEM_VIEW]}
                    setLinkForNotes={setLinkForNotes}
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
                    setSelectedItems={setSelectedItems}
                    isSelected={isSelected}
                    setEditedSession={setEditedSession}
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
                  setSelectedItems={setSelectedItems}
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
                  setSelectedItems={setSelectedItems}
                  isSelected={isSelected}
                />
              )}
            />
          </ErrorBoundary>

          <LinkDialog
            link={editedLink}
            setEditedLink={setEditedLink}
          ></LinkDialog>

          <SessionDialog
            session={editedSession}
            setEditedSession={setEditedSession}
          />

          {linkForNotes && (
            <NotesDialog link={linkForNotes} setEditedLink={setLinkForNotes} />
          )}

          {selectedItems.length > 1 && (
            <ItemsActionBar
              items={selectedItems}
              setSelectedItems={setSelectedItems}
            />
          )}
        </div>
      )}
    </>
  );
}
