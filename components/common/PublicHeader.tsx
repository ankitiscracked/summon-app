import Link from "next/link";

export default function PublicHeader() {
  return (
    <div className="flex items-center justify-between bg-amber-800 py-4 px-24">
      <span className="text-2xl font-bold text-white">Summon</span>
      <div className="flex w-[40%] items-center justify-center space-x-4">
        <input
          placeholder="Dearest, share with me your email..."
          className="w-full rounded-full bg-white px-4 py-1 text-sm text-amber-800 placeholder-gray-500 outline-none"
        />
        <button className="w-36 rounded-full bg-amber-50 px-2 py-0.5 text-sm text-amber-900">
          Join waitlist
        </button>
      </div>
      <div className="space-x-16 text-white">
        <Link href="/">Roadmap</Link>
        <Link href="/">About</Link>
      </div>
    </div>
  );
}
