import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import {
  DoubleArrowRightIcon,
  MagnifyingGlassIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { useContext } from "react";
import { SidebarContext } from "../utils/contexts";
import { useAuth } from "../utils/useAuth";

export default function Header({ setSidebarVisible }) {
  const auth = useAuth();
  const sidebarVisible = useContext(SidebarContext);

  function logout() {
    auth.logOut();
  }

  return (
    <div className="mt-4 flex justify-between">
      {!sidebarVisible && (
        <div className="ml-24 flex items-center justify-end">
          <button className="flex items-center justify-center rounded-md p-2 text-center hover:bg-slate-200">
            <DoubleArrowRightIcon
              className="  h-4 w-4 text-gray-800"
              onClick={() => setSidebarVisible(true)}
            />
          </button>
        </div>
      )}
      <div className="flex flex-1 items-center justify-center">
        <Link
          href="/"
          className="font-serif text-xl font-extrabold italic text-blue-600"
        >
          Summon
        </Link>
        <div className="ml-4 flex w-[40%] items-center justify-between rounded-lg bg-[#F3F3F3] p-2">
          <div className="ml-2 flex items-center">
            <MagnifyingGlassIcon className="h-5 w-5 text-slate-500" />
            <p className="ml-2 text-base text-slate-500">
              Search links, sessions, topics and tags
            </p>
          </div>
          <div className="mx-0-2 space-x-2 text-xs font-semibold text-slate-500">
            <span className="rounded-md border border-slate-300 px-1 py-0.5">
              Ctrl
            </span>
            <span className="rounded-md border border-slate-300 px-1 py-0.5   ">
              K
            </span>
          </div>
        </div>
      </div>
      <div className="pr-8">
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            <Avatar.Root className="">
              <Avatar.Image
                className="h-9 w-9 rounded-full"
                src={auth.user.photoURL}
              />
              <Avatar.Fallback />
            </Avatar.Root>
          </DropdownMenu.Trigger>

          <DropdownMenu.Portal>
            <DropdownMenu.Content
              side="left"
              className="mt-12 w-56 space-y-2 divide-y-2 rounded-md bg-white p-2 shadow-md shadow-gray-400"
            >
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  {auth.user.displayName}
                </p>
                <p className="text-xs text-gray-400">{auth.user.email}</p>
              </div>
              <div className="my-2 flex flex-col space-y-2">
                <DropdownMenu.Item className="rounded-md py-1 text-sm hover:bg-gray-200">
                  <button onClick={logout}>Logout</button>
                </DropdownMenu.Item>
              </div>
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>
      </div>
    </div>
  );
}
