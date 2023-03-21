import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useAuth } from "../utils/useAuth";

export default function Login() {
  const [loginErrorMessage, setLoginErrorMessage] = useState();
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (auth.user) {
      router.push("/");
    }
  });

  function onLoginButtonClick() {
    try {
      auth.logIn();
    } catch (error) {
      setLoginErrorMessage(error.message);
    }
  }

  return (
    <div className="flex flex-col items-center">
      <p className="text-xl font-extrabold italic text-blue-500">
        Welcome to Summon!
      </p>
      <button
        onClick={onLoginButtonClick}
        className="mt-4 border px-4 py-2 text-gray-500 shadow-md"
      >
        Login with Google
      </button>
      {loginErrorMessage && (
        <p className="mt-4 text-sm font-bold text-red-500">
          {loginErrorMessage}
        </p>
      )}
    </div>
  );
}
