import {
  CopyIcon,
  DoubleArrowLeftIcon,
  Link1Icon,
  MagnifyingGlassIcon,
  Share1Icon,
  Share2Icon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { useContext } from "react";
import { SidebarContext } from "../utils/contexts";
import { useAuth } from "../utils/useAuth";
import TopTags from "./sidebar/TopTags";
import TopTopics from "./sidebar/TopTopics";

export default function Sidebar({ setSidebarVisible }) {
  const auth = useAuth();
  const sidebarVisible = useContext(SidebarContext);

  return (
    <div
      className={`w-1/5 bg-[#F8F8FA] p-4 ${
        sidebarVisible ? "visible" : "hidden"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-gray-700">
          {auth.user.displayName}
        </p>
        <button
          className="rounded-md p-2 hover:bg-slate-200"
          onClick={() => setSidebarVisible(false)}
        >
          <DoubleArrowLeftIcon />
        </button>
      </div>
      <div className="mt-4 flex flex-col space-y-2">
        <TopTags />
        <TopTopics />
        <div className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
          <Link1Icon className="h-4 w-4" />
          <Link href="/linkBundles">Link Bundles</Link>
        </div>
        <div className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
          <CopyIcon className="h-4 w-4" />
          <Link href="/linkBundles">Copied</Link>
        </div>
        <div className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
          <Share2Icon className="h-4 w-4" />
          <Link href="/linkBundles">Shared</Link>
        </div>
        <div className="flex items-center space-x-4 rounded-sm px-2 py-1 hover:bg-slate-200">
          <MagnifyingGlassIcon className="h-4 w-4" />
          <Link href="/searches">Saved Searches</Link>
        </div>
      </div>
    </div>
  );
}
