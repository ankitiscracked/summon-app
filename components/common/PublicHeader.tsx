import Link from "next/link";

export default function PublicHeader() {
  return (
    <div className="flex items-center justify-between bg-amber-800 py-2 px-24">
      <span className="text-2xl font-bold text-white">Summon</span>
      <div className="space-x-16 text-white">
        <Link href="/">Roadmap</Link>
        <Link href="/">About</Link>
      </div>
    </div>
  );
}
