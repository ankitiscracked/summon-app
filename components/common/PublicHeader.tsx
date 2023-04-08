import Image from "next/image";
import Link from "next/link";
import summonLogo from "../../public/Summon.png";
import localFont from "@next/font/local";

const chillax = localFont({ src: "../../public/Chillax-Semibold.otf" });

export default function PublicHeader() {
  return (
    <div className="mx-32 mt-4 flex justify-between font-sans">
      <div className="flex items-center space-x-2">
        <Image src={summonLogo} alt="Summon Logo" width={36} height={36} />
        <span className={`${chillax.className} text-2xl text-slate-700`}>
          Summon
        </span>
      </div>
      <Link href="/">
        <p className="rounded-md bg-slate-700 px-2 py-1 text-white">
          Get started
        </p>
      </Link>
    </div>
  );
}
