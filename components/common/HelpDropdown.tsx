import { DocumentTextIcon, PuzzlePieceIcon } from "@heroicons/react/24/outline";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { QuestionMarkIcon } from "@radix-ui/react-icons";
import Link from "next/link";
export default function HelpDropdown() {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="rounded-full border bg-white p-2 shadow-lg hover:shadow-lg focus:outline-none">
        <QuestionMarkIcon className="hover:h-6 hover:w-6" />
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          side="top"
          className="mr-8 flex flex-col rounded-md bg-white opacity-100 shadow-lg shadow-gray-300"
        >
          <div className="w-56 py-2">
            <p className="w-full rounded-t-md bg-gray-100 p-2 text-sm font-semibold text-gray-700">
              Help and Support
            </p>
            <div className="mt-2 flex flex-col space-y-2">
              <DropdownMenu.Item className="flex items-center space-x-2 px-2 hover:bg-gray-50 focus:outline-none">
                <DocumentTextIcon className="h-4 w-4" />
                <Link className="text-sm" href="/privacy-policy">
                  Privacy Policy
                </Link>
              </DropdownMenu.Item>
              <DropdownMenu.Item className="flex items-center space-x-2 px-2 hover:bg-gray-50 focus:outline-none">
                <PuzzlePieceIcon className="h-4 w-4" />

                <a
                  href="https://chrome.google.com/webstore/detail/summon-web-extension/hipmnjjhemkdolbgomcokmliedadkocn"
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm"
                >
                  Downlaod web extension
                </a>
              </DropdownMenu.Item>
            </div>
          </div>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
