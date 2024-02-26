import axios from "axios";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useQueryClient } from "react-query";
import { LinkMixContext } from "../../utils/appUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import LinkMixDialog from "../common/LinkMixDialog";
import * as Dialog from "@radix-ui/react-dialog";

export default function LinkMixActionBar() {
  const { selectedLinkIds, setSelectedLinkIds } = useContext(LinkMixContext);
  const { currentUser: user } = useAuth();
  const queryClient = useQueryClient();

  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  const router = useRouter();
  const linkMixId = router.asPath.split("/")[2];

  async function deleteLinks() {
    try {
      await axios.delete(`${SUMMON_API_BASE}/linkmixes/${linkMixId}/links`, {
        headers: { idToken: await user.getIdToken() },
        data: { linkIds: selectedLinkIds },
      });

      queryClient.invalidateQueries({ queryKey: ["linkmix", linkMixId] });
      setSelectedLinkIds([]);
      setSuccessToastMessage("Deleted the links from link mix");
    } catch (error) {
      setFailedToastMessage("Failed to delete links from the link mix");
    }
  }

  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex w-[50%] items-center rounded-md 
      border border-gray-200 bg-orange-50 px-4 py-3 opacity-100 shadow-lg shadow-gray-400"
    >
      <p className="text-sm font-semibold text-amber-800">
        {selectedLinkIds.length} items selected
      </p>
      <div className="ml-auto flex items-center space-x-4">
        <LinkMixDialog
          trigger={
            <Dialog.Trigger className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
              Add to linkmix
            </Dialog.Trigger>
          }
          selectedLinkIds={selectedLinkIds}
          setSelectedLinkIds={setSelectedLinkIds}
          sourceLinkmixId={linkMixId}
          context="LINKMIX_PAGE"
        />

        <button
          onClick={() => {
            deleteLinks();
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Delete
        </button>

        <button
          onClick={() => {
            setSelectedLinkIds([]);
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Deselect all
        </button>
      </div>
    </div>
  );
}
