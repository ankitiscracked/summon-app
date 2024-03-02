import Image from "next/image";
import { featureShowcase, moreFeatures } from "../../data/homepage";
import { useAuth } from "../../utils/useAuth";
import PublicFooter from "../common/PublicFooter";
import PublicHeader from "../common/PublicHeader";

import summonDashboardImage from "../../public/summon-dashboard.jpg";
import feautureImage5 from "../../public/feature-image-5.jpg";
import Head from "next/head";
import { DoubleArrowRightIcon } from "@radix-ui/react-icons";
import { useReadOnly } from "slate-react";
import { useEffect, useRef } from "react";
import { getTagColors } from "../../utils/constants";

function getFeatureImage(index: number) {
  console.log(index);
  if (index === 4) {
    return feautureImage5;
  } else return summonDashboardImage;
}

function WhySummon() {
  return (
    <div className="mt-8 flex flex-col space-y-2 rounded-md border border-amber-800 bg-amber-50 p-4 text-sm text-amber-900 lg:mt-20 lg:rounded-xl lg:py-8 lg:px-32 lg:text-xl">
      <span>
        Most curation tools only solve for the curation part and leave the
        expression part. Your only option is social media.
      </span>
      <span>
        We end up accumulating so much only to be overwhelmed by it. Your
        thoughts never see the light of the day.
      </span>
      <span>
        Summon is painstakingly designed to build your personal corner on the
        internet.
      </span>
    </div>
  );
}

function FeatureCard({ direction, feature, index }) {
  return (
    <div className="mt-8 flex w-full items-center max-sm:flex-col lg:mt-32 lg:space-x-4">
      <Image
        className="h-[90%] rounded-md lg:w-1/2
        lg:rounded-lg"
        src={getFeatureImage(index)}
        alt="Feature image"
      />

      <div className="flex flex-col p-4 lg:w-1/2 lg:flex-1 lg:p-8">
        <div className="flex flex-col gap-4">
          <span className="block text-xl font-semibold text-amber-800 lg:text-4xl">
            {feature.header}
          </span>
          <span className="block text-sm text-gray-500 lg:text-base">
            {feature.synopsis}
          </span>
        </div>

        <div className="mt-6 flex flex-col gap-4 lg:mt-12">
          {feature.details?.map((detail, index) => (
            <div
              className="flex w-fit items-center space-x-4 rounded-md bg-orange-50 px-4 py-2"
              key={index}
            >
              <DoubleArrowRightIcon />
              <span className="block text-sm text-orange-800 lg:text-lg">
                {detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const auth = useAuth();

  const captionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (captionRef.current) {
        const { bg, fg } = getTagColors();
        captionRef.current.style.backgroundColor = bg;
        captionRef.current.style.color = fg;
      }
    }, 1000);
  });

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, maximum-scale=1.0, user-scalable=no"
        ></meta>
      </Head>
      <PublicHeader />

      <div className="mx-8 flex flex-col items-center lg:mx-24">
        <div className="mt-8 flex flex-col items-center lg:mt-12 lg:flex-row lg:space-x-8">
          <div className="flex flex-col max-sm:items-center lg:w-[45%]">
            <span
              ref={captionRef}
              className="inline-block w-max rounded-md font-serif text-3xl font-bold text-amber-900 lg:p-2 lg:text-6xl"
            >
              Remix the internet
            </span>

            <span className="mt-2 inline-block text-sm text-gray-500 lg:text-base">
              Summon is the fastest and funkiest way to curate and publish your
              personal internet
            </span>

            <button
              onClick={() => auth.logIn()}
              className="mt-8 mb-4 w-max rounded-md bg-orange-100 px-4 py-1 font-semibold text-amber-800 outline-none hover:bg-amber-800 hover:text-white lg:mt-8"
            >
              Login with Google
            </button>
          </div>

          <Image
            src={summonDashboardImage}
            alt="Summon Homepage Banner"
            className="rounded-md lg:w-[55%] lg:rounded-2xl"
          />
        </div>

        <WhySummon />

        {featureShowcase.map((feature, i) => (
          <FeatureCard
            direction={i % 2 === 0 ? "left" : "right"}
            feature={feature}
            index={i}
            key={i}
          />
        ))}

        <div className="mt-12 flex w-full flex-wrap justify-around gap-4 lg:mt-24">
          {moreFeatures.map((feature, i) => (
            <div
              className="flex h-fit w-64 flex-col space-y-2 rounded-md border border-orange-200 bg-amber-50 p-4"
              key={i}
            >
              <span className="font-semibold text-amber-800">
                {feature.title}
              </span>
              <span className="text-sm text-gray-600">{feature.caption}</span>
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
    </>
  );
}
