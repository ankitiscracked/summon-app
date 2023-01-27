import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";

export default function ListDropdownMenu({ side }) {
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
          <DropdownMenu.Item className="text-sm">
            Add to Inbox
          </DropdownMenu.Item>
          <DropdownMenu.Item className="text-sm">
            Add a reminder
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
