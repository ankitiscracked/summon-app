import { ChevronRightIcon } from "@heroicons/react/24/solid";
import Link from "next/link";

export default function SettingsNavLayout({ children }) {
  return (
    <div className="m-20 mx-auto w-2/3">
      <span className="text-xl font-bold text-amber-900">Settings</span>
      <div className="mt-8 flex h-[70vh] justify-center divide-x divide-gray-100">
        <section className="mr-4 flex w-[25%] flex-col">
          <Link
            href={"/settings/telegram"}
            className="flex items-center justify-between rounded p-2 hover:bg-orange-100"
          >
            <span className="text-sm">Telegram Connection</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
          <Link
            href={"/settings/gdrive"}
            className="flex items-center justify-between rounded p-2 hover:bg-orange-100"
          >
            <span className="text-sm">Google Drive Connection</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </section>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
