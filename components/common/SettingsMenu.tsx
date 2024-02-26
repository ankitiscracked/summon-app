import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ExitIcon, GearIcon } from "@radix-ui/react-icons";
import { useAuth } from "../../utils/useAuth";
import Link from "next/link";

export default function SettingsMenu() {
  const { currentUser: user, logOut } = useAuth();

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="rounded-full border border-orange-50">
        <Avatar.Root>
          {user && (
            <>
              <Avatar.Image
                className="h-9 w-9 rounded-full"
                src={user.photoURL}
              />
              <Avatar.Fallback>{user.displayName}</Avatar.Fallback>
            </>
          )}
        </Avatar.Root>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="left"
          className="mt-12 w-48 space-y-2 divide-y-2 rounded-md bg-white shadow-md shadow-gray-400"
        >
          {user && (
            <div className="px-2 py-1">
              <p className="text-sm font-semibold text-gray-700">
                {user.displayName}
              </p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>
          )}

          <div className="my-2 flex flex-col space-y-2">
            <DropdownMenu.Item
              asChild
              className="flex items-center space-x-2 py-1 px-2 text-sm outline-none hover:bg-gray-200"
            >
              <Link href={"/settings/telegram"}>
                <GearIcon className="text-gray-700" />
                <span className="text-sm font-semibold text-gray-700">
                  Settings
                </span>
              </Link>
            </DropdownMenu.Item>

            <button>
              <DropdownMenu.Item
                className="flex items-center space-x-2 py-1 px-2 text-sm outline-none hover:bg-gray-200"
                onClick={() => logOut()}
              >
                <ExitIcon className="text-gray-700" />
                <span className="text-sm font-semibold text-gray-700">
                  Logout
                </span>
              </DropdownMenu.Item>
            </button>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
