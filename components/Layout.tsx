import { useState } from "react";
import {
  CommonActionsContext,
  useApiQuery,
  UserPreferenceContext,
} from "../utils/renderUtils";
import CommandPallete from "./command/CommandPallette";
import HelpDropdown from "./common/HelpDropdown";
import Header from "./Header";
import Sidebar from "./Sidebar";

import { useLoadSearchIndexes } from "../utils/searchUtils";
import { UserPreference } from "../utils/types/authTypes";
import { LinkOrSessionArray } from "../utils/types/commonTypes";
import { Link } from "../utils/types/linkTypes";
import { Session } from "../utils/types/sessionTypes";
import ItemsActionBar from "./common/ItemsActionBar";
import LinkDialog from "./common/LinkDialog";
import NotesDialog from "./common/NotesDialog";
import SessionDialog from "./common/SessionDialog";
import Toast from "./common/Toast";
import _ from "lodash";
import Head from "next/head";

export default function Layout({ children }) {
  const [openCommandPallette, setOpenCommandPallette] = useState(false);
  const [linkForNotes, setLinkForNotes] = useState<Link>();
  const [editedLink, setEditedLink] = useState<Link>();
  const [editedSession, setEditedSession] = useState<Session>();
  const [selectedItems, setSelectedItems] = useState<LinkOrSessionArray>([]);
  const [userPreferences, setUserPreferences] = useState<UserPreference>();
  const [successToastMessage, setSuccessToastMessage] = useState<string>();
  const [failedToastMessage, setFailedToastMessage] = useState<string>();

  const { data } = useApiQuery<UserPreference>(
    "userPreferences",
    "/user/preferences",
    { options: { enable: !userPreferences } }
  );

  const isItemSelected = (item: Link | Session) => {
    return Boolean(
      selectedItems.find((selectedItem) => selectedItem.id === item.id)
    );
  };

  useLoadSearchIndexes();

  return (
    <UserPreferenceContext.Provider value={userPreferences ?? data}>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no"
        ></meta>
      </Head>
      <div className="flex w-[100vw]">
        <Sidebar setUserPreferences={setUserPreferences} />

        <CommonActionsContext.Provider
          value={{
            setLinkForNotesAction: setLinkForNotes,
            setEditedSessionAction: setEditedSession,
            setSelectedItemsAction: setSelectedItems,
            setUserPreferencesAction: setUserPreferences,
            setEditedLinkAction: setEditedLink,
            setSuccessToastMessage: setSuccessToastMessage,
            setFailedToastMessage: setFailedToastMessage,
            isItemSelected: isItemSelected,
          }}
        >
          <div className="flex-1">
            <Header
              setOpenCommandPallette={setOpenCommandPallette}
              setUserPreferences={setUserPreferences}
            />

            <CommandPallete
              openCommandPallette={openCommandPallette}
              setOpenCommandPallette={setOpenCommandPallette}
            />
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

            {!_.isEmpty(selectedItems) && (
              <ItemsActionBar items={selectedItems} />
            )}

            <Toast
              open={!!successToastMessage || !!failedToastMessage}
              successMessage={successToastMessage}
              errorMessage={failedToastMessage}
              setSucessMessage={setSuccessToastMessage}
              setErrorMessage={setFailedToastMessage}
            />
          </div>
        </CommonActionsContext.Provider>
      </div>
    </UserPreferenceContext.Provider>
  );
}
