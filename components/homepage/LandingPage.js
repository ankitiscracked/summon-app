import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuth } from "../../utils/useAuth";

export default function LandingPage() {
  const auth = useAuth();

  function login() {
    auth.logIn();
  }

  return (
    <div className="flex flex-col p-8">
      <div className="mt-44 flex flex-col items-center">
        <p className="text-5xl font-bold text-gray-700">
          Batteries included bookmarking
        </p>
        <p className="italics mt-2 text-gray-500">Never lose any link again</p>
        <button
          onClick={login}
          className="mt-8 rounded-md border-2 border-slate-300 px-4 py-1"
        >
          Login with Google
        </button>
      </div>
    </div>
  );
}
