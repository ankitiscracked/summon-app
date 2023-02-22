import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useMutation, useQueryClient } from "react-query";

export default function ItemDropdownMenu({ side, itemId, itemType }) {
  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;
  const queyClient = useQueryClient();

  const inboxMutation = useMutation({
    mutationFn: () => {
      axios.post(`${url}/inbox`, {
        itemId: itemId,
        type: itemType,
        unread: true,
      });
    },
    onSuccess: () => {
      queyClient.invalidateQueries({ queryKey: "inbox" });
    },
  });

  const pinMutation = useMutation({
    mutationFn: () => {
      axios.post(`${url}/pins`, {
        itemId: itemId,
        type: itemType,
      });
    },
    onSuccess: () => {
      queyClient.invalidateQueries({
        queryKey: [`${itemType === "LINK" ? "links" : "sessions"}`, "homepage"],
      });
    },
  });

  function ActionItem({ title, action }) {
    return (
      <button className="flex w-full items-start rounded-md hover:bg-slate-200">
        <DropdownMenu.Item
          onSelect={() => action()}
          className="py-1 px-3 text-sm outline-none "
        >
          <button>{title}</button>
        </DropdownMenu.Item>
      </button>
    );
  }

  return (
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
          <ActionItem
            action={() => inboxMutation.mutate()}
            title="Add to inbox"
          />
          <ActionItem title="Add a reminder" />
          <ActionItem
            action={() => pinMutation.mutate()}
            title={`Pin to the ${
              itemType === "LINK" ? "links" : "sessions"
            } tab`}
          />
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
