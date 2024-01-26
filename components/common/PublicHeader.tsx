import Link from "next/link";

export default function PublicHeader() {
  return (
    <div className="flex justify-between bg-amber-800 px-4 py-4 lg:px-24">
      <span className="text-lg font-bold text-white  lg:text-2xl">Summon</span>
      <div className="space-x-4 text-white  lg:space-x-16">
        <Link className="text-sm" href="/">
          Roadmap
        </Link>
        <Link className="text-sm" href="/">
          About
        </Link>
      </div>
    </div>
  );
}
