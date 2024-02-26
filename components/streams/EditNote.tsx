import * as Popover from "@radix-ui/react-popover";
import axios from "axios";
import {
  Dispatch,
  ReactElement,
  SetStateAction,
  useContext,
  useState,
} from "react";
import { useQueryClient } from "react-query";
import { SUMMON_API_BASE } from "../../utils/constants";
import { CommonActionsContext } from "../../utils/renderUtils";
import { useAuth } from "../../utils/useAuth";

export default function EditNotePopover({
  trigger,
  chunks,
  collectionId,
  itemType,
  itemId,
  setEditing,
}: {
  trigger: ReactElement;
  chunks: string[];
  collectionId: string;
  itemType: "LINK" | "IMAGE" | "SNIPPET" | "LINKMIX_LINK";
  itemId: string;
  setEditing: Dispatch<SetStateAction<boolean>>;
}) {
  const { currentUser: user } = useAuth();
  const { setSuccessToastMessage } = useContext(CommonActionsContext);
  const [updatedNote, setUpdatedNote] = useState<string>();
  const [open, setOpen] = useState(false);
  const qc = useQueryClient();

  async function updateNote() {
    try {
      if (itemType === "LINKMIX_LINK") {
        await axios.patch(
          `${SUMMON_API_BASE}/linkmixes/${collectionId}/note/${itemId}`,
          { chunks: updatedNote.split("\n") },
          { headers: { idToken: await user.getIdToken() } }
        );
      } else {
        await axios.patch(
          `${SUMMON_API_BASE}/streams/${collectionId}/note/${itemId}`,
          { itemType: itemType, note: { chunks: updatedNote.split("\n") } },
          { headers: { idToken: await user.getIdToken() } }
        );
      }

      setOpen(false);
      setEditing(false);
      setSuccessToastMessage("Note has been updated");
      qc.invalidateQueries([
        itemType === "LINKMIX_LINK" ? "linkmix" : "stream",
        collectionId,
      ]);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <Popover.Root
      open={open}
      onOpenChange={(open) => {
        setOpen(open);
        setEditing(open);
      }}
    >
      <Popover.Trigger asChild>{trigger}</Popover.Trigger>
      <Popover.Portal>
        <Popover.Content side="bottom" sideOffset={4} className="w-full">
          <div className="w-[350px] rounded-md border bg-orange-100 p-2 shadow-md">
            <textarea
              value={updatedNote ?? chunks?.join("\n\n")}
              onChange={(e) => setUpdatedNote(e.target.value)}
              className="w-full resize-none rounded-sm p-2 text-[12px] text-gray-700 focus:outline-none"
            />
            <div className="mt-1 flex justify-end">
              <button
                onClick={() => updateNote()}
                className="rounded-md border border-amber-800 bg-orange-50 px-2 py-0.5 text-[12px] text-amber-800 hover:bg-amber-800 hover:text-white"
              >
                Save
              </button>
            </div>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
