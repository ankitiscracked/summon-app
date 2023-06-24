import localFont from "@next/font/local";
import Link from "next/link";

export default function PublicFooter() {
  return (
    <div className="flex border-t border-orange-200 bg-amber-50 px-24 pt-8 font-sans">
      <div className="mb-8 flex flex-1 flex-col">
        <Link href="/">
          <span className="text-2xl font-extrabold text-amber-800">Summon</span>
        </Link>
        <p className="text-gray-500">Curation has never been easier</p>
        <div className="mt-28 text-gray-500">
          <p>© Summon, Inc. All rights reserved.</p>
        </div>
      </div>
      <div className="flex space-x-8 text-amber-800">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/roadmap">Roadmap</Link>
      </div>
    </div>
  );
}
