import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="h-screen border border-black p-4">
      <div className="flex flex-col space-y-2">
        <Link href="/topics">Topics</Link>
        <Link href="/tags">Tags</Link>
        <Link href="/linkBundles">Link Bundles</Link>
      </div>
    </div>
  );
}
