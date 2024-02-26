import axios from "axios";
import { useRouter } from "next/router";
import { useContext } from "react";
import { useQueryClient } from "react-query";
import { StreamContext } from "../../utils/appUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import StreamDialog from "./StreamDialog";
import * as Dialog from "@radix-ui/react-dialog";

export default function StreamActionBar() {
  const { selectedItems, setSelectedItems } = useContext(StreamContext);
  const { currentUser: user } = useAuth();
  const queryClient = useQueryClient();

  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  const router = useRouter();
  const streamId = router.asPath.split("/")[2];

  async function deleteItems() {
    try {
      await axios.delete(`${SUMMON_API_BASE}/streams/${streamId}/items`, {
        headers: { idToken: await user.getIdToken() },
        data: { items: selectedItems },
      });

      queryClient.invalidateQueries({ queryKey: ["stream", streamId] });
      setSelectedItems([]);
      setSuccessToastMessage("Deleted the selected items from the stream");
    } catch (error) {
      setFailedToastMessage("Failed to delete items from the stream");
    }
  }

  console.log("selected items: ", selectedItems);
  return (
    <div
      className="fixed inset-x-0 bottom-0 mx-auto mb-4 flex w-[50%] items-center rounded-md 
      border border-gray-200 bg-orange-50 px-4 py-3 opacity-100 shadow-lg shadow-gray-400"
    >
      <p className="text-sm font-semibold text-amber-800">
        {selectedItems.length} items selected
      </p>
      <div className="ml-auto flex items-center space-x-4">
        <StreamDialog
          trigger={
            <Dialog.Trigger className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white">
              Add to stream
            </Dialog.Trigger>
          }
          selectedItems={selectedItems}
          sourceStreamId={streamId}
          context="STREAM_PAGE"
          clearState={() => setSelectedItems([])}
        />

        <button
          onClick={() => {
            deleteItems();
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Delete
        </button>

        <button
          onClick={() => {
            setSelectedItems([]);
          }}
          className="rounded-full border border-amber-800 px-4 py-1 text-sm font-semibold text-amber-800 hover:bg-amber-800 hover:text-white"
        >
          Deselect all
        </button>
      </div>
    </div>
  );
}
