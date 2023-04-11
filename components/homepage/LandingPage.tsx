import Image from "next/image";
import { useAuth } from "../../utils/useAuth";
import PublicHeader from "../common/PublicHeader";
import summonHeroBanner from "../../public/Summon_Homepage.jpeg";
import { featureCopy, purpose } from "../../data/homepage";
import PublicFooter from "../common/PublicFooter";
import { useRouter } from "next/router";
import Home from "../../pages";

function WhySummon() {
  return (
    <div className="mt-20 flex w-3/4 flex-col items-center space-y-2 rounded-2xl bg-slate-50 px-8 py-4">
      <p className="text-3xl text-slate-700">Why Summon?</p>
      <p>{purpose}</p>
      <p className="font-semibold">
        Read more about the story and the roadmap.
      </p>
      <button className="mt-8 rounded-md bg-slate-600 px-4 py-1 text-white">
        Read
      </button>
    </div>
  );
}

function FeatureCard({ direction, content }) {
  return (
    <div className="mt-16 flex h-96 w-3/4 space-x-8 rounded-lg border-2 border-slate-100 p-8 shadow-sm">
      {direction === "left" ? (
        <>
          <div className="relative flex-1">
            <Image src={summonHeroBanner} alt="Feature image" fill />
          </div>
          <div className="flex flex-1 flex-col justify-center space-y-2">
            <p>{content.header}</p>
            <p>{content.description}</p>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-1 flex-col justify-center space-y-2">
            <p>{content.header}</p>
            <p>{content.description}</p>
          </div>
          <div className="relative h-32 w-1/2 flex-1">
            <Image src={summonHeroBanner} alt="Feature image" />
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
    <>
      <PublicHeader />
      <div className="flex flex-col items-center p-8 font-sans">
        <div className="mt-24 flex flex-col items-center">
          <p className="font-serif text-6xl text-gray-700">
            Curation has never been easier
          </p>
          <p className="italics mt-2 text-gray-500">
            Summon is the world&poss first curation tool that is optimised to
            access web links before you finish thinking
          </p>
          <button
            onClick={login}
            className="mt-8 rounded-md bg-slate-600 px-4 py-1 text-white"
          >
            Login with Google
          </button>
          <Image
            src={summonHeroBanner}
            alt="Summon Homepage Banner"
            className="mt-16 w-2/3"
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
        <div className="my-16 flex flex-col items-center space-y-4">
          <p className="font-serif text-3xl text-slate-700 ">
            Ready to start curating your own internet?
          </p>
          <button
            onClick={login}
            className="rounded-md bg-slate-600 px-4 py-1 text-white"
          >
            Login with Google
          </button>
        </div>
      </div>
      <PublicFooter />
    </>
  );
}
