import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "react-query";
import {
  useInboxMutation,
  useLinkMutation,
  usePinMutation,
} from "../../utils/renderUtils";
import { ActionItem, ItemDropdown } from "../../utils/types/commonTypes";
import StreamDialog from "../streams/StreamDialog";
import LinkMixDialog from "./LinkMixDialog";
import { LINK } from "../../utils/constants";

export default function ItemDropdownMenu({
  renderDirection = "left",
  itemId,
  itemType,
  viewContext,
}: ItemDropdown) {
  const queryClient = useQueryClient();
  const { addToInbox, removeFromInbox } = useInboxMutation(
    queryClient,
    itemId,
    itemType
  );

  const { pinItem, unpinItem } = usePinMutation(queryClient, itemId, itemType);
  const { deleteLink } = useLinkMutation(queryClient);

  const addReminder = () => {
    //todo: implement this
    alert("Reminder added");
  };

  function ActionItem({ title, action }: ActionItem) {
    return (
      <DropdownMenu.Item asChild onSelect={() => action()} className="">
        <button className="flex w-full items-start rounded-md py-1 px-3 text-sm outline-none hover:bg-slate-200">
          {title}
        </button>
      </DropdownMenu.Item>
    );
  }

  function AddToStreamAction() {
    return (
      <DropdownMenu.Item asChild className="py-1 px-3 text-sm outline-none">
        <StreamDialog
          trigger={
            <Dialog.Trigger className="flex w-full items-start rounded-md py-1 px-3 text-sm outline-none hover:bg-slate-200">
              Add to stream
            </Dialog.Trigger>
          }
          selectedItems={[{ id: itemId, type: LINK }]}
          context="LINKS_TAB"
        />
      </DropdownMenu.Item>
    );
  }

  function AddToLinkMixAction() {
    return (
      <DropdownMenu.Item asChild className="py-1 px-3 text-sm outline-none">
        <LinkMixDialog
          trigger={
            <Dialog.Trigger className="flex w-full items-start rounded-md py-1 px-3 text-sm outline-none hover:bg-slate-200">
              Add to link mix
            </Dialog.Trigger>
          }
          selectedLinkIds={[itemId]}
          context="LINKS_TAB"
        />
      </DropdownMenu.Item>
    );
  }

  function InboxActionItem() {
    if (viewContext === "INBOX_TAB") {
      return (
        <ActionItem
          title="Remove from inbox"
          action={() => removeFromInbox.mutate()}
        />
      );
    } else {
      return (
        <ActionItem title="Add to inbox" action={() => addToInbox.mutate()} />
      );
    }
  }

  function PinActionItem() {
    if (viewContext === "LINKS_TAB" || viewContext === "SESSIONS_TAB") {
      return (
        <ActionItem
          title={`Unpin this ${itemType === "LINK" ? "Link" : "Session"}`}
          action={() => unpinItem.mutate()}
        />
      );
    } else {
      return (
        <ActionItem
          title={`Pin to the ${itemType === "LINK" ? "links" : "sessions"} tab`}
          action={() => pinItem.mutate()}
        />
      );
    }
  }

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="invisible rounded-md bg-white group-hover:visible">
        <DotsHorizontalIcon aria-label="Link actions"></DotsHorizontalIcon>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={renderDirection}
          className="flex flex-col rounded-md bg-white p-1 opacity-100 shadow-lg shadow-gray-300"
        >
          <InboxActionItem />
          <ActionItem title="Add a reminder" action={addReminder} />
          <PinActionItem />
          <AddToStreamAction />
          <AddToLinkMixAction />
          <ActionItem title="Delete" action={() => deleteLink.mutate(itemId)} />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
