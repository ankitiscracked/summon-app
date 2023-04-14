import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { CopyIcon, DotsHorizontalIcon, TrashIcon } from "@radix-ui/react-icons";

export default function SelectedItemsMenu() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="rounded-md px-2 py-1 outline-none hover:bg-gray-100 focus:outline-none">
        <DotsHorizontalIcon aria-label="Selected items actions"></DotsHorizontalIcon>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="top"
          sideOffset={12}
          className="flex flex-col items-start justify-start rounded-md bg-white p-1 font-sans opacity-100 drop-shadow-lg"
        >
          <DropdownMenu.Item className="w-full outline-none hover:outline-none focus:outline-none">
            <button className="flex w-full items-center space-x-2 rounded-md px-2 py-1 text-[13px] hover:bg-gray-100">
              <TrashIcon />
              <p>Add reminders</p>
            </button>
          </DropdownMenu.Item>
          <DropdownMenu.Item className="w-full outline-none hover:outline-none focus:outline-none">
            <button className="flex w-full items-center space-x-2 rounded-md px-2 py-1 text-[13px] hover:bg-gray-100">
              <CopyIcon />
              <p>Copy link URLs</p>
            </button>
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
