import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import {
  CommonActionsContext,
  useApiQuery,
  UserPreferenceContext,
} from "../utils/renderUtils";
import CommandPallete from "./command/CommandPallette";
import Fallback from "./common/Fallback";
import HelpDropdown from "./common/HelpDropdown";
import Header from "./Header";
import Sidebar from "./Sidebar";
import {
  Link,
  LinkOrSessionArray,
  Session,
  UserPreference,
} from "../utils/types";
import LinkDialog from "./common/LinkDialog";
import SessionDialog from "./common/SessionDialog";
import NotesDialog from "./common/NotesDialog";
import ItemsActionBar from "./common/ItemsActionBar";
import { useLoadSearchIndexes } from "../utils/searchUtils";

export default function Layout({ children }) {
  const [openCommandPallette, setOpenCommandPallette] = useState(false);
  const [linkForNotes, setLinkForNotes] = useState<Link>();
  const [editedLink, setEditedLink] = useState<Link>();
  const [editedSession, setEditedSession] = useState<Session>();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const [userPreferences, setUserPreferences] = useState<UserPreference>();

  const { data } = useApiQuery<UserPreference>(
    "userPreferences",
    "/user/preferences",
    { options: { enable: !userPreferences } }
  );

  const isSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  useLoadSearchIndexes();

  return (
    <UserPreferenceContext.Provider value={userPreferences ?? data}>
      <div className="flex">
        <ErrorBoundary FallbackComponent={Fallback}>
          <Sidebar setUserPreferences={setUserPreferences} />
        </ErrorBoundary>

        <CommonActionsContext.Provider
          value={{
            setLinkForNotesAction: setLinkForNotes,
            setEditedSessionAction: setEditedSession,
            setSelectedItemsActioin: setSelectedItems,
            setUserPreferencesAction: setUserPreferences,
            setEditedLinkAction: setEditedLink,
            functions: [isSelected],
          }}
        >
          <div className="flex-1 transition-all duration-300 ease-in-out">
            <ErrorBoundary FallbackComponent={Fallback}>
              <Header
                setOpenCommandPallette={setOpenCommandPallette}
                setUserPreferences={setUserPreferences}
              />
            </ErrorBoundary>

            <ErrorBoundary FallbackComponent={Fallback}>
              <CommandPallete
                openCommandPallette={openCommandPallette}
                setOpenCommandPallette={setOpenCommandPallette}
              />
            </ErrorBoundary>
            {children}
            <div className="fixed bottom-0 right-0 mr-4 mb-4 flex">
              <HelpDropdown />
            </div>

            <LinkDialog
              link={editedLink}
              setEditedLink={setEditedLink}
            ></LinkDialog>

            <SessionDialog
              session={editedSession}
              setEditedSession={setEditedSession}
            />

            {linkForNotes && (
              <NotesDialog
                link={linkForNotes}
                setEditedLink={setLinkForNotes}
              />
            )}

            {selectedItems.length > 1 && (
              <ItemsActionBar
                items={selectedItems}
                setSelectedItems={setSelectedItems}
              />
            )}
          </div>
        </CommonActionsContext.Provider>
      </div>
    </UserPreferenceContext.Provider>
  );
}
