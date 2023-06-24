import Image from "next/image";
import { featureCopy } from "../../data/homepage";
import Home from "../../pages";
import { useAuth } from "../../utils/useAuth";
import PublicFooter from "../common/PublicFooter";
import PublicHeader from "../common/PublicHeader";

import summonDashboardImage from "../../public/summon_dashboard.jpg";

const whySummonStyle = {
  borderRadius: "16px",
  background:
    "linear-gradient(180deg, #FFE5CE 0%, rgba(255, 254, 254, 0.00) 100%)",
};

function WhySummon() {
  return (
    <div
      className="mt-20 flex flex-col space-y-2 rounded-2xl px-32 py-8"
      style={whySummonStyle}
    >
      <p>
        Most curation tools only foucs on the curation part but not enough on
        the searching part.
      </p>
      <p>
        We end up collecting a lot of things only to be overwhelmed by it but
        resorting back to uncurated browsing.
      </p>
      <p>Summon is painstakingly desing to solve the search problem.</p>
    </div>
  );
}

function FeatureCard({ direction, content }) {
  return (
    <div className="mt-32 flex h-96 w-full space-x-16 rounded-lg border border-orange-200 shadow-md">
      {direction === "left" ? (
        <>
          <div className="relative flex-1">
            <Image src={summonDashboardImage} alt="Feature image" fill />
          </div>

          <div className="flex flex-1 flex-col space-y-2 pt-8">
            <p className="text-3xl font-semibold text-amber-800">
              Dashboard for your fav links
            </p>
            <p className="text-gray-500">
              You fav links should be neat, organized and should be there when
              you open the app
            </p>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-1 flex-col space-y-2 pl-16 pt-8">
            <p className="text-3xl font-semibold text-amber-800">
              Dashboard for your fav links
            </p>
            <p className="text-gray-500">
              You fav links should be neat, organized and should be there when
              you open the app
            </p>
          </div>
          <div className="relative flex-1">
            <Image src={summonDashboardImage} alt="Feature image" fill />
          </div>
        </>
      )}
    </div>
  );
}

export default function LandingPage() {
  const auth = useAuth();

  function login() {
    auth.logIn();
  }

  if (auth.user) return <Home />;
  return (
    <div className="bg-orange-50">
      <PublicHeader />
      <div className="mx-24 flex flex-col items-center font-sans">
        <div className="mt-24 flex space-x-8">
          <div className="w-1/2">
            <p className="font-serif text-5xl font-bold text-amber-900">
              Curation has never been easier
            </p>
            <p className="italics mt-2 text-gray-500">
              Summon is the world’s first curation tool that is optimised to
              access web links before you finish thinking.
            </p>
            <button
              onClick={login}
              className="mt-8 rounded-md bg-orange-200 px-4 py-1 text-amber-800"
            >
              Login with Google
            </button>
          </div>
          <Image
            src={summonDashboardImage}
            alt="Summon Homepage Banner"
            className="w-1/2 rounded-md"
          />
        </div>
        <WhySummon />

        {featureCopy.map((copy, i) => (
          <FeatureCard
            direction={i % 2 === 0 ? "left" : "right"}
            content={copy}
            key={i}
          />
        ))}

        <div className="mx-auto mt-24 flex flex-wrap space-x-8">
          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>

          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>

          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>

          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>
        </div>

        <div className="mx-auto mt-8 flex flex-wrap space-x-8">
          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>

          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>

          <div className="w-64 bg-amber-100 p-2">
            <p className="text-lg font-semibold text-amber-800">
              another feature
            </p>
            <p>smol feature description</p>
          </div>
        </div>

        <div className="mt-24 mb-16 flex flex-col items-center space-y-8 ">
          <p className="font-serif text-3xl text-amber-900">
            Ready to start curating your own internet?
          </p>
          <button
            onClick={login}
            className="mt-8 rounded-md bg-orange-200 px-4 py-1 text-amber-800"
          >
            Login with Google
          </button>
        </div>
      </div>
      <PublicFooter />
    </div>
  );
}
