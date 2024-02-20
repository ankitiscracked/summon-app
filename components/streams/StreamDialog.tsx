import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon, Cross2Icon } from "@radix-ui/react-icons";
import axios from "axios";
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllStreams } from "../../utils/apiUtils";
import { SelectedStreamItem } from "../../utils/appUtils";
import { SUMMON_API_BASE, queryKeys } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { ViewContext } from "../../utils/types/commonTypes";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";

export default function StreamDialog({
  trigger,
  selectedItems,
  setSelectedItems,
  sourceStreamId,
  context,
}: {
  selectedItems: SelectedStreamItem[];
  setSelectedItems?: Dispatch<SetStateAction<SelectedStreamItem[]>>;
  trigger?: ReactElement;
  sourceStreamId?: string;
  context: ViewContext;
}) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const [selectedStream, setSelectedStream] = useState<{
    id: string;
    value: string;
  }>();

  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState<string>();
  const [isSaving, setIsSaving] = useState(false);

  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  const streamLoadOptions = (inputValue: string) =>
    getAllStreams(inputValue, user);

  function cleanup() {
    setIsSaving(false);
    setOpen(false);
    setSelectedStream(null);
    if (setSelectedItems) {
      setSelectedItems([]);
    }
  }

  async function addItemsToStream() {
    setIsSaving(true);
    try {
      if (context === "STREAM_PAGE") {
        if (selectedStream.id) {
          await axios.put(
            `${SUMMON_API_BASE}/streams/${selectedStream.id}/migrate_items`,
            { sourceStreamId: sourceStreamId, items: selectedItems },
            { headers: { idToken: await user.getIdToken() } }
          );
        } else {
          await axios.post(
            `${SUMMON_API_BASE}/streams/migrate_items`,
            {
              title: selectedStream.value,
              description: description,
              sourceStreamId: sourceStreamId,
              items: selectedItems,
            },
            { headers: { idToken: await user.getIdToken() } }
          );
        }

        queryClient.invalidateQueries(["stream", sourceStreamId]);
        setSuccessToastMessage("Items added to the stream");
      } else if (context === "LINKS_TAB") {
        if (selectedStream.id) {
          await axios.put(
            `${SUMMON_API_BASE}/streams/${selectedStream.id}/`,
            { linkIds: selectedItems.map((item) => item.id) },
            { headers: { idToken: await user.getIdToken() } }
          );
        } else {
          await axios.post(
            `${SUMMON_API_BASE}/streams`,
            {
              title: selectedStream.value,
              description: description,
              linkIds: selectedItems.map((item) => item.id),
            },
            { headers: { idToken: await user.getIdToken() } }
          );
        }

        setSuccessToastMessage("Link added to the stream");
        queryClient.invalidateQueries(queryKeys.HOMEPAGE_LINKS);
      }
      cleanup();
    } catch (error) {
      setFailedToastMessage("Failed to add items to the stream");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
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

            {selectedStream && !selectedStream.id && (
              <div className="mt-4">
                <input
                  onChange={(e) => setDescription(e.target.value)}
                  type="text"
                  placeholder="Gimme a nice description"
                  className="w-full rounded-md border bg-amber-50 p-2 text-sm text-amber-800 outline-amber-600"
                />
              </div>
            )}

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
