import localFont from "@next/font/local";
import Link from "next/link";
const chillax = localFont({ src: "../../public/Chillax-Semibold.otf" });

export default function PublicFooter() {
  return (
    <div className="flex w-full items-center justify-center bg-slate-50 p-16 font-sans">
      <div className="flex flex-1 flex-col pl-16">
        <Link href="/">
          <span className={`${chillax.className} text-3xl text-slate-700`}>
            Summon
          </span>
        </Link>
        <p className="text-slate-400">Curation has never been easier</p>
        <div className="mt-32 text-slate-400">
          <p>© Summon, Inc. All rights reserved.</p>
        </div>
      </div>
      <div className="flex flex-1 justify-center space-x-8">
        <Link href="/">Summon Home</Link>
        <Link href="/about">About</Link>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/roadmap">Roadmap</Link>
      </div>
    </div>
  );
}
