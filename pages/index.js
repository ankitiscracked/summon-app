import HeroSection from "../components/HeroSection";
import HomeNavigation from "../components/HomeNavigtion";
import Layout from "../components/Layout";

export default function Home() {
  return (
    <>
      <Layout>
        <div className="mx-24 flex flex-row space-x-4 font-sans subpixel-antialiased">
          <div className=" flex w-3/4 flex-col">
            <HeroSection />
            <HomeNavigation />
          </div>
          <div className="mt-20 flex h-64 w-1/4 flex-col space-y-2 rounded-md bg-gray-100 p-4 font-sans subpixel-antialiased">
            <div className="rounded-md bg-white px-4 py-4">
              <p className="font-bold text-gray-600">
                Import twitter bookmarks
              </p>
              <p className="text-xs font-medium">
                Bring all your twitter bookmarks to search them with a few
                clicks!
              </p>
              <button className="mt-4 rounded-md border px-4 py-1 text-gray-700 shadow-md">
                Import
              </button>
            </div>
          </div>
        </div>
      </Layout>
    </>
  );
}
