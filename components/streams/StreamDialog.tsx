import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon, Cross2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import { ReactElement, useContext, useState } from "react";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreams } from "../../utils/apiUtils";
import { SelectedStreamItem } from "../../utils/appUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";
import { useQueryClient } from "react-query";
import { ViewContext } from "../../utils/types/commonTypes";

export default function StreamDialog({
  trigger,
  selectedItems,
  sourceStreamId,
  context,
}: {
  selectedItems: SelectedStreamItem[];
  trigger?: ReactElement;
  sourceStreamId?: string;
  context: ViewContext;
}) {
  const [selectedStream, setSelectedStream] = useState<{
    id: string;
    value: string;
  }>();
  const [isSaving, setIsSaving] = useState(false);

  const qc = useQueryClient();
  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  const { user } = useAuth();
  const streamLoadOptions = (inputValue: string) =>
    getAllStreams(inputValue, user);

  async function addItemsToStream() {
    setIsSaving(true);
    try {
      if (context === "STREAM_PAGE") {
        await axios.put(
          `${SUMMON_API_BASE}/streams/${selectedStream.id}/migrate_items`,
          { sourceStreamId: sourceStreamId, items: selectedItems },
          { headers: { idToken: await user.getIdToken() } }
        );
        setSuccessToastMessage("Items added to the stream");
        qc.invalidateQueries(["stream", sourceStreamId]);
      } else if (context === "LINKS_TAB") {
        await axios.put(
          `${SUMMON_API_BASE}/streams/${selectedStream.id}/`,
          { linkIds: selectedItems.map((item) => item.id) },
          { headers: { idToken: await user.getIdToken() } }
        );
        setSuccessToastMessage("Link added to the stream");
        qc.invalidateQueries(["homepage_links"]);
      }
    } catch (error) {
      setFailedToastMessage("Failed to add items to the stream");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog.Root>
      {trigger}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-80" />
        <Dialog.Content className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-white p-6 font-sans focus:outline-none">
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-semibold text-gray-600">
                Add to stream
              </Dialog.Title>
              <Dialog.Close>
                <button
                  onClick={() => setSelectedStream(null)}
                  className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-gray-700 hover:bg-slate-200 focus:shadow-gray-200 focus:outline-none"
                  aria-label="Close"
                >
                  <Cross2Icon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <div>
            {!selectedStream && (
              <div>
                <AsyncCreatableSelect
                  loadOptions={streamLoadOptions}
                  placeholder="Choose or create stream"
                  isClearable={true}
                  backspaceRemovesValue={true}
                  className="mt-8 text-xs"
                  name="stream"
                  onChange={(value) => setSelectedStream(value)}
                />
              </div>
            )}

            {selectedStream && (
              <div className="mt-4 flex items-center justify-between rounded-md border-2 bg-amber-50 p-2">
                <span className="text-amber-700">{selectedStream.value}</span>
                <button className="rounded-full p-1 hover:bg-amber-900 hover:text-white">
                  <Cross1Icon onClick={() => setSelectedStream(null)} />
                </button>
              </div>
            )}

            <button className="mt-4 flex w-full items-start rounded-md border p-2 text-sm text-gray-700  hover:bg-amber-900 hover:text-white">
              Create new stream
            </button>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => addItemsToStream()}
                disabled={!selectedStream || isSaving}
                className={`${
                  selectedStream ? "bg-amber-900 text-white" : ""
                } rounded-md px-2 py-1 disabled:bg-gray-100 disabled:text-gray-400`}
              >
                {isSaving ? <LoadingSpinner display={true} /> : "Done"}
              </button>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
