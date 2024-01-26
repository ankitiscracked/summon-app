import Link from "next/link";

export default function PublicFooter() {
  return (
    <>
      <div className="flex flex-col items-center border-t border-orange-200 bg-amber-50 p-4 font-sans lg:px-24 lg:pt-8">
        <div className="mb-8 hidden flex-1 flex-col lg:flex">
          <Link href="/">
            <span className="text-2xl font-extrabold text-amber-800">
              Summon
            </span>
          </Link>
          <p className="text-gray-500">Curation has never been easier</p>
          <div className="mt-28 text-gray-500">
            <p>© Summon, Inc. All rights reserved.</p>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-4 text-amber-800 lg:gap-8">
          <Link className="text-sm" href="/">
            Home
          </Link>
          <Link className="text-sm" href="/about">
            About
          </Link>
          <Link className="text-sm" href="/privacy-policy">
            Privacy Policy
          </Link>
          <Link className="text-sm" href="/roadmap">
            Roadmap
          </Link>
        </div>

        <div className="mt-4 flex items-center text-gray-500 ">
          <span className="text-sm">© Summon, Inc. All rights reserved.</span>
        </div>
      </div>
    </>
  );
}
