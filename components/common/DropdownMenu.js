import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import axios from "axios";
import { useMutation, useQueryClient } from "react-query";

export default function ListDropdownMenu({ side, itemId, itemType }) {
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

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild className="bg-white">
        <DotsHorizontalIcon aria-label="Link actions"></DotsHorizontalIcon>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side={side}
          className="space-y-2 rounded-md bg-white p-4 opacity-100 shadow-lg shadow-gray-300"
        >
          <DropdownMenu.Item
            onSelect={() => inboxMutation.mutate()}
            className="text-sm"
          >
            <button>Add to Inbox</button>
          </DropdownMenu.Item>
          <DropdownMenu.Item className="text-sm">
            <button>Add a reminder</button>
          </DropdownMenu.Item>
          <DropdownMenu.Item
            onSelect={() => pinMutation.mutate()}
            className="text-sm"
          >
            <button>{`Pin to the ${
              itemType === "LINK" ? "links" : "sessions"
            } tab`}</button>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
