import * as Dialog from "@radix-ui/react-dialog";
import { Cross1Icon, Cross2Icon } from "@radix-ui/react-icons";
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { CommonActionsContext } from "../../utils/renderUtils";

import axios from "axios";
import { useQueryClient } from "react-query";
import AsyncCreatableSelect from "react-select/async-creatable";
import { getAllItemOptions } from "../../utils/apiUtils";
import { SUMMON_API_BASE } from "../../utils/constants";
import { ViewContext } from "../../utils/types/commonTypes";
import { useAuth } from "../../utils/useAuth";
import LoadingSpinner from "../messages/LoadingSpinner";

export default function LinkMixDialog({
  trigger,
  selectedLinkIds,
  setSelectedLinkIds,
  sourceLinkmixId,
  context,
}: {
  trigger?: ReactElement;
  selectedLinkIds: string[];
  setSelectedLinkIds?: Dispatch<SetStateAction<string[]>>;
  sourceLinkmixId?: string;
  context: ViewContext;
}) {
  const { currentUser: user } = useAuth();
  const queryClient = useQueryClient();

  const [selectedLinkMix, setSelectedLinkMix] = useState<{
    id?: string;
    value?: string;
  }>();

  const [open, setOpen] = useState(false);
  const [description, setDescription] = useState<string>();
  const [isSaving, setIsSaving] = useState(false);

  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);

  const linkmixLoadOptions = (inputValue: string) =>
    getAllItemOptions(inputValue, "LINKMIX", user);

  function cleanup() {
    setIsSaving(false);
    setOpen(false);
    setSelectedLinkMix(null);
    if (setSelectedLinkIds) {
      setSelectedLinkIds([]);
    }
  }

  async function addItemsToLinkMix() {
    setIsSaving(true);
    try {
      if (context === "LINKMIX_PAGE") {
        if (selectedLinkMix.id) {
          await axios.put(
            `${SUMMON_API_BASE}/linkmixes/${selectedLinkMix.id}/migrate_links`,
            { sourceLinkMixId: sourceLinkmixId, linkIds: selectedLinkIds },
            { headers: { idToken: await user.getIdToken() } }
          );
        } else {
          await axios.post(
            `${SUMMON_API_BASE}/linkmixes/migrate_links`,
            {
              title: selectedLinkMix.value,
              description: description,
              sourceLinkMixId: sourceLinkmixId,
              linkIds: selectedLinkIds,
            },
            { headers: { idToken: await user.getIdToken() } }
          );
        }

        queryClient.invalidateQueries(["linkmix", sourceLinkmixId]);
        setSuccessToastMessage("Links added to the link mix");
      } else if (context === "LINKS_TAB") {
        if (selectedLinkMix.id) {
          await axios.put(
            `${SUMMON_API_BASE}/linkmixes/${selectedLinkMix.id}/`,
            { linkIds: selectedLinkIds },
            { headers: { idToken: await user.getIdToken() } }
          );
        } else {
          await axios.post(
            `${SUMMON_API_BASE}/linkmixes`,
            {
              title: selectedLinkMix.value,
              description: description,
              linkIds: selectedLinkIds,
            },
            { headers: { idToken: await user.getIdToken() } }
          );
        }

        setSuccessToastMessage("Link added to the link mix");
        queryClient.invalidateQueries(["homepage_links"]);
      }
      cleanup();
    } catch (error) {
      setFailedToastMessage("Failed to add links to the link mix");
      setIsSaving(false);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      {trigger}
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black opacity-50"></Dialog.Overlay>
        <Dialog.Content
          className="fixed top-[50%] left-[50%] w-[90vw] max-w-[450px] translate-x-[-50%] translate-y-[-50%] rounded-md bg-orange-50 p-6 
          font-sans focus:outline-none"
        >
          <div className="flex flex-col">
            <div className="flex flex-row justify-between">
              <Dialog.Title className="text-lg font-bold text-amber-800">
                Add to a link mix
              </Dialog.Title>
              <Dialog.Close>
                <button
                  className="inline-flex h-[25px] w-[25px] appearance-none items-center justify-center rounded-full text-amber-800
                  hover:bg-orange-200 focus:shadow-gray-200 focus:outline-none"
                  aria-label="Close"
                  onClick={() => setSelectedLinkMix(null)}
                >
                  <Cross2Icon />
                </button>
              </Dialog.Close>
            </div>
          </div>

          <div>
            {!selectedLinkMix && (
              <div>
                <AsyncCreatableSelect
                  loadOptions={linkmixLoadOptions}
                  placeholder="Choose or create linkmix"
                  isClearable={true}
                  backspaceRemovesValue={true}
                  className="mt-8 text-xs"
                  name="stream"
                  onChange={(value) => setSelectedLinkMix(value)}
                />
              </div>
            )}

            {selectedLinkMix && (
              <div className="mt-4 flex items-center justify-between rounded-md border-2 bg-amber-50 p-2">
                <span className="text-amber-700">{selectedLinkMix.value}</span>
                <button className="rounded-full p-1 hover:bg-amber-900 hover:text-white">
                  <Cross1Icon onClick={() => setSelectedLinkMix(null)} />
                </button>
              </div>
            )}

            {selectedLinkMix && !selectedLinkMix.id && (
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
                onClick={() => addItemsToLinkMix()}
                disabled={!selectedLinkMix || isSaving}
                className={`${
                  selectedLinkMix ? "bg-amber-900 text-white" : ""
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
