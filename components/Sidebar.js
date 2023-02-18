import {
  DoubleArrowLeftIcon,
  Link1Icon,
  TargetIcon,
} from "@radix-ui/react-icons";
import Link from "next/link";
import { useContext, useState } from "react";
import { SidebarContext } from "../utils/contexts";
import { useAuth } from "../utils/useAuth";
import { HashtagIcon } from "@heroicons/react/24/solid";

export default function Sidebar({ setSidebarVisible, sidebarVisible }) {
  const auth = useAuth();
  return (
    <div
      className={`w-[560px] bg-[#F8F8FA] p-4 ${
        sidebarVisible ? "visible" : "hidden"
      }`}
    >
      <div className="flex items-center justify-between">
        <p className="text-base font-semibold text-gray-700">
          {auth.user.displayName}
        </p>
        <button className="rounded-md p-2 hover:bg-slate-200">
          <DoubleArrowLeftIcon onClick={() => setSidebarVisible(false)} />
        </button>
      </div>
      <div className="mt-4 flex flex-col space-y-2">
        <div className="flex items-center space-x-4">
          <HashtagIcon className="h-4 w-4" />
          <Link href="/tags">Tags</Link>
        </div>
        <div className="flex items-center space-x-4">
          <TargetIcon className="h-4 w-4" />
          <Link href="/tags">Topics</Link>
        </div>
        <div className="flex items-center space-x-4">
          <Link1Icon className="h-4 w-4" />
          <Link href="/linkBundles">Link Bundles</Link>
        </div>
      </div>
    </div>
  );
}
