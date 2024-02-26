import * as Dialog from "@radix-ui/react-dialog";
import axios from "axios";
import { useContext, useState } from "react";
import { createPortal } from "react-dom";
import { LinkActionsContext } from "../../utils/appUtils";
import { LINK, SUMMON_API_BASE, queryKeys } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import StreamDialog from "../streams/StreamDialog";
import LinkMixDialog from "./LinkMixDialog";
import { useQueryClient } from "react-query";

function Actions() {
  const { currentUser: user } = useAuth();
  const qc = useQueryClient();
  const [linkMixDialogOpened, setLinkMixDialogOpened] = useState(false);

  const { selectedLinkIds, setSelectedLinkIds } =
    useContext(LinkActionsContext);

  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  async function bulkDeleteLinks() {
    try {
      await axios.delete(`${SUMMON_API_BASE}/links/bulk`, {
        headers: { idToken: await user.getIdToken() },
        data: { linkIds: selectedLinkIds },
      });
      setSuccessToastMessage("Links have been deleted");
      qc.invalidateQueries(queryKeys.HOMEPAGE_LINKS);
      setSelectedLinkIds([]);
    } catch (error) {
      setFailedToastMessage("Links couldn't be deleted");
    }
  }

  console.log(selectedLinkIds);
  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex w-[50%] items-center rounded-md 
    border border-gray-200 bg-orange-50 px-4 py-3 opacity-100 shadow-lg shadow-gray-400"
    >
      <p className="text-sm font-semibold text-amber-800">
        {selectedLinkIds.length} links selected
      </p>
      <div className="ml-auto flex items-center space-x-4">
        <StreamDialog
          trigger={
            <Dialog.Trigger className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
              Add to stream
            </Dialog.Trigger>
          }
          selectedItems={selectedLinkIds.map((linkId) => ({
            id: linkId,
            type: LINK,
          }))}
          context="LINKS_TAB"
          clearState={() => setSelectedLinkIds([])}
        />

        <LinkMixDialog
          trigger={
            <Dialog.Trigger className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
              Add to linkmix
            </Dialog.Trigger>
          }
          selectedLinkIds={selectedLinkIds}
          setSelectedLinkIds={setSelectedLinkIds}
          context="LINKS_TAB"
        />

        <button
          onClick={() => bulkDeleteLinks()}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Delete
        </button>

        <button
          onClick={() => setSelectedLinkIds([])}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Deselect all
        </button>
      </div>
    </div>
  );
}

export default function LinkActionsBar() {
  return <>{createPortal(<Actions />, document.body)}</>;
}
