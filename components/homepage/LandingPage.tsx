import Image from "next/image";
import { featureShowcase, moreFeatures } from "../../data/homepage";
import { useAuth } from "../../utils/useAuth";
import PublicFooter from "../common/PublicFooter";
import PublicHeader from "../common/PublicHeader";

import summonDashboardImage from "../../public/summon_dashboard.jpg";
import Head from "next/head";

const whySummonStyle = {
  background:
    "linear-gradient(180deg, #FFE5CE 0%, rgba(255, 254, 254, 0.00) 100%)",
};

function WhySummon() {
  return (
    <div
      className="mt-8 flex flex-col space-y-2 rounded-md p-4 text-sm text-gray-800 lg:mt-20 lg:rounded-2xl lg:py-8 lg:px-32"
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

function FeatureCard({ direction, feature }) {
  return (
    <div className="mt-8 flex flex-col rounded-md border border-orange-200 shadow-md lg:mt-32 lg:h-96 lg:space-x-16 lg:rounded-lg">
      <div className="lg:relative lg:flex-1">
        <Image src={summonDashboardImage} alt="Feature image" />
      </div>

      <div className="flex flex-col items-center space-y-2 p-4 lg:flex-1 lg:pt-8">
        <span className="text-xl font-semibold text-amber-800 lg:text-3xl">
          {feature.header}
        </span>
        <span className="text-sm text-gray-500">{feature.description}</span>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const auth = useAuth();

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no"
        ></meta>
      </Head>
      <div>
        <PublicHeader />

        <div className="mx-8 flex flex-col items-center lg:mx-24">
          <div className="mt-8 flex flex-col items-center lg:mt-24 lg:flex-row">
            <div className="flex flex-col items-center justify-center lg:w-1/2">
              <span className="inline-block font-serif text-3xl font-bold text-amber-900 lg:text-5xl">
                Curation has never been easier
              </span>
              <span className="mt-2 inline-block text-sm italic text-gray-500">
                {/* Summon is the world’s first curation tool that inspires you to
                create things out of your favorite internet raw material */}
                Summon is the fastest and funkiest way to curate and publish
                your personal internet
              </span>

              <button
                onClick={() => auth.logIn()}
                className="mt-8 mb-4 rounded-md bg-orange-100 px-4 py-1 font-semibold text-amber-800 lg:mt-8"
              >
                Login with Google
              </button>
            </div>

            <Image
              src={summonDashboardImage}
              alt="Summon Homepage Banner"
              className="rounded-md lg:w-1/2"
            />
          </div>
          <WhySummon />

          {featureShowcase.map((feature, i) => (
            <FeatureCard
              direction={i % 2 === 0 ? "left" : "right"}
              feature={feature}
              key={i}
            />
          ))}

          <div className="mx-auto mt-12 flex flex-wrap justify-center gap-4 lg:mt-24">
            {moreFeatures.map((feature, i) => (
              <div
                className="w-64 rounded-md border border-orange-200 bg-amber-50 p-2 text-center"
                key={i}
              >
                <p className="font-semibold text-amber-800">another feature</p>
                <p className="text-sm text-gray-600">
                  smol feature description
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 mb-8 flex flex-col items-center space-y-4 lg:mb-16 lg:mt-24 lg:space-y-8">
            <span className="font-serif text-xl text-amber-900 lg:text-3xl">
              Ready to build your own internet?
            </span>
            <button
              onClick={() => auth.logIn()}
              className="rounded-md bg-orange-100 px-4 py-1 text-amber-800 lg:mt-8"
            >
              Login with Google
            </button>
          </div>
        </div>
        <PublicFooter />
      </div>
    </>
  );
}
