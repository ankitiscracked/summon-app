import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { firebaseAuth } from "../data/firebase";
import { AuthState } from "./types/authTypes";
import { useRouter } from "next/router";

const auth = firebaseAuth;

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }) {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  return useContext(AuthContext);
};

function useProvideAuth() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User>(null);
  const router = useRouter();

  const logOut = () => {
    signOut(auth);
  };

  const logIn = () => {
    signInWithPopup(auth, new GoogleAuthProvider());
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (loggedInUser) => {
      console.log("user on auth state change: ", loggedInUser);
      setIsLoading(false);
      if (loggedInUser) {
        setUser(loggedInUser);
      } else {
        setUser(null);
        router.push("/");
      }
    });

    return () => unsubscribe();
  }, []);

  return {
    isLoading,
    user,
    logIn,
    logOut,
  };
}
