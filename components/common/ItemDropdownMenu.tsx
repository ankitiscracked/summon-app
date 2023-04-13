import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "react-query";
import { useInboxMutation, usePinMutation } from "../../utils/renderUtils";
import { ActionItem, ItemDropdown } from "../../utils/types";
import LinkDialogTrigger from "../links/LinkDialogTrigger";
import LinkDialog from "./LinkDialog";

export default function ItemDropdownMenu({
  renderDirection = "left",
  itemId,
  itemType,
  viewContext = "GENERAL",
}: ItemDropdown) {
  const queryClient = useQueryClient();
  const { addToInbox, removeFromInbox } = useInboxMutation(
    queryClient,
    itemId,
    itemType
  );

  const { pinItem, unpinItem } = usePinMutation(queryClient, itemId, itemType);

  const addReminder = () => {
    //todo: implement this
    alert("Reminder added");
  };

  function ActionItem({ title, action }: ActionItem) {
    return (
      <button className="flex w-full items-start rounded-md hover:bg-slate-200">
        <DropdownMenu.Item
          onSelect={() => action()}
          className="py-1 px-3 text-sm outline-none"
        >
          <button>{title}</button>
        </DropdownMenu.Item>
      </button>
    );
  }

  function InboxActionItem() {
    if (viewContext === "INBOX") {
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
    if (viewContext === "LINK" || viewContext === "SESSION") {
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
    <>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger className="rounded-md bg-white">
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
            <DropdownMenu.Item>
              <LinkDialog
                trigger={
                  <LinkDialogTrigger>
                    <button>Edit link</button>
                  </LinkDialogTrigger>
                }
              ></LinkDialog>
            </DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </>
  );
}
