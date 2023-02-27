import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { useQueryClient } from "react-query";
import {
  GENERAL_CONTEXT,
  INBOX_CONTEXT,
  LINKS_CONTEXT,
  SESSIONS_CONTEXT,
} from "../../utils/constants";
import {
  addToInbox,
  pinMutation,
  removeFromInbox,
  unpinMutation,
} from "../../utils/mutations";

export default function ItemDropdownMenu({
  side,
  itemId,
  itemType,
  context = GENERAL_CONTEXT,
}) {
  const queryClient = useQueryClient();

  function ActionItem({ title, action }) {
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
    if (context === GENERAL_CONTEXT) {
      return (
        <ActionItem
          title="Add to inbox"
          action={() => addToInbox(queryClient, itemId, itemType).mutate()}
        />
      );
    } else if (context === INBOX_CONTEXT) {
      return (
        <ActionItem
          title="Remove from inbox"
          action={() => removeFromInbox(queryClient, itemId, itemType).mutate()}
        />
      );
    }
  }

  function PinActionItem() {
    if (context === LINKS_CONTEXT || context === SESSIONS_CONTEXT) {
      return (
        <ActionItem
          title={`Unpin this ${itemType === "LINK" ? "Link" : "Session"}`}
          action={() => unpinMutation(queryClient, itemId, itemType).mutate()}
        />
      );
    } else {
      return (
        <ActionItem
          title={`Pin to the ${itemType === "LINK" ? "links" : "sessions"} tab`}
          action={() => pinMutation(queryClient, itemId, itemType).mutate()}
        />
      );
    }
  }

  return (
    <>
      <DropdownMenu.Root>
        <button>
          <DropdownMenu.Trigger className="rounded-md bg-white">
            <DotsHorizontalIcon aria-label="Link actions"></DotsHorizontalIcon>
          </DropdownMenu.Trigger>
        </button>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side={side}
            className="flex flex-col rounded-md bg-white p-1 opacity-100 shadow-lg shadow-gray-300"
          >
            <InboxActionItem />
            <ActionItem title="Add a reminder" />
            <PinActionItem />
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </>
  );
}
