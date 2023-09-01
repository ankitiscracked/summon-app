import Image from "next/image";
import { featureShowcase, moreFeatures } from "../../data/homepage";
import Home from "../../pages";
import { useAuth } from "../../utils/useAuth";
import PublicFooter from "../common/PublicFooter";
import PublicHeader from "../common/PublicHeader";

import axios from "axios";
import { useEffect, useRef, useState } from "react";
import summonDashboardImage from "../../public/summon_dashboard.jpg";
import { SUMMON_API_BASE } from "../../utils/constants";
import LoadingSpinner from "../messages/LoadingSpinner";
import { User } from "firebase/auth";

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

function FeatureCard({ direction, feature }) {
  return (
    <div className="mt-32 flex h-96 w-full space-x-16 rounded-lg border border-orange-200 shadow-md">
      {direction === "left" ? (
        <>
          <div className="relative flex-1">
            <Image src={summonDashboardImage} alt="Feature image" fill />
          </div>

          <div className="flex flex-1 flex-col space-y-2 pt-8">
            <p className="text-3xl font-semibold text-amber-800">
              {feature.header}
            </p>
            <p className="text-gray-500">{feature.description}</p>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-1 flex-col space-y-2 pl-16 pt-8">
            <p className="text-3xl font-semibold text-amber-800">
              {feature.header}
            </p>
            <p className="text-gray-500">{feature.description}</p>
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
  const [showJoinWaitlistForm, setshowJoinWaitlistForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);
  const [email, setEmail] = useState(null);

  const [isSaving, setIsSaving] = useState(false);
  const isLoggingIn = useRef(false);

  useEffect(() => {
    async function isInWaitlist(user: User) {
      try {
        await axios.get(
          `${SUMMON_API_BASE}/public/waitlist?email=${user.email}`,
          {
            headers: { idToken: await user.getIdToken(true) },
          }
        );
        auth.setLoggedOut(false);
      } catch (error) {
        auth.logOut();
      }
    }

    if (auth.user) {
      isLoggingIn.current = true;
      isInWaitlist(auth.user);
    } else {
      if (isLoggingIn.current) {
        setshowJoinWaitlistForm(true);
      }
    }
  }, [auth.user]);

  async function addToWaitlist(email: string) {
    setErrorMessage(null);
    setIsSaving(true);
    try {
      await axios.post(`${SUMMON_API_BASE}/public/waitlist`, { email: email });
      setSuccessMessage(
        "You have been added to the waitlist. Unlike your situationships, you'll not be left unseen."
      );
    } catch (error) {
      setErrorMessage(
        "Onooo, not again. Don't worry. Let me take care of this nuisance."
      );
    } finally {
      setIsSaving(false);
    }
  }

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
              Summon is the world’s first curation tool that inspires you to
              create things out of your favorite internet raw material
            </p>

            {!showJoinWaitlistForm && (
              <button
                onClick={() => auth.logIn()}
                className="mt-8 rounded-md bg-orange-200 px-4 py-1 text-amber-800"
              >
                Login with Google
              </button>
            )}

            {showJoinWaitlistForm && (
              <>
                <div className="mt-8 flex w-[80%] items-center justify-center space-x-4">
                  <input
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Dearest, share with me your email..."
                    className="w-full rounded-full border-2 border-amber-900 bg-white px-4 py-1 text-sm text-amber-800 placeholder-gray-500 outline-none"
                  />
                  <button
                    disabled={!!successMessage}
                    onClick={() => addToWaitlist(email)}
                    className="w-36 rounded-full border border-amber-900 bg-amber-800 px-2 py-0.5 text-sm text-white"
                  >
                    Join waitlist
                  </button>
                  <LoadingSpinner display={isSaving} />
                </div>
                <div className="mt-8">
                  {successMessage && (
                    <span className="rounded-md border border-green-500 bg-green-50 px-2 py-1 text-xs font-semibold text-green-500">
                      {successMessage}
                    </span>
                  )}
                  {errorMessage && (
                    <span className="rounded-md border border-red-500 bg-red-50 px-2 py-1 text-xs font-semibold text-red-500">
                      {errorMessage}
                    </span>
                  )}
                </div>
              </>
            )}
          </div>

          <Image
            src={summonDashboardImage}
            alt="Summon Homepage Banner"
            className="w-1/2 rounded-md"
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

        <div className="mx-auto mt-24 flex space-x-8">
          {moreFeatures.slice(0, 4).map((feature, i) => (
            <div
              className="w-64 rounded-md border border-orange-200 bg-amber-100 p-2 text-center"
              key={i}
            >
              <p className="font-semibold text-amber-800">another feature</p>
              <p className="text-sm text-gray-600">smol feature description</p>
            </div>
          ))}
        </div>

        <div className="mx-auto mt-16 flex flex-wrap space-x-8">
          {moreFeatures.slice(5, 8).map((feature, i) => (
            <div
              className="w-64 rounded-md border border-orange-200 bg-amber-100 p-2 text-center"
              key={i}
            >
              <p className="font-semibold text-amber-800">another feature</p>
              <p className="text-sm text-gray-600">smol feature description</p>
            </div>
          ))}
        </div>

        <div className="mt-24 mb-16 flex flex-col items-center space-y-8 ">
          <p className="font-serif text-3xl text-amber-900">
            Ready to start curating your own internet?
          </p>
          <button
            onClick={() => auth.logIn()}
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
