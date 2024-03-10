import { ChevronRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export default function SettingsNavLayout({ children }) {
  return (
    <div className="m-20 mx-auto w-2/3">
      <span className="text-2xl font-bold text-amber-900">Settings</span>
      <div className="mt-8 flex h-[70vh] justify-center divide-x divide-gray-100">
        <div className="flex w-[30%] flex-col space-y-4">
          <section className="mr-4 flex flex-col space-y-2">
            <span className="text-sm font-semibold text-gray-500">
              Sources of curation
            </span>
            <Link
              href={"/settings/telegram"}
              className="flex items-center justify-between rounded p-2 hover:bg-orange-100"
            >
              <span className="text-sm text-gray-700">Telegram Connection</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </section>
          <section className="mr-4 flex flex-col space-y-2">
            <span className="text-sm font-semibold text-gray-500">
              Media storage
            </span>
            <Link
              href={"/settings/gdrive"}
              className="flex items-center justify-between rounded p-2 hover:bg-orange-100"
            >
              <span className="text-sm text-gray-700">
                Google Drive Connection
              </span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          </section>
        </div>

        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
