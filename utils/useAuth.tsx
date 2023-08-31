import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import { firebaseAuth } from "../data/firebase";
import { AuthState } from "./types";

const auth = firebaseAuth;

const AuthContext = createContext<AuthState | null>(null);

export function ProvideAuth({ children }) {
  const auth = useProvideAuth();
  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  return useContext(AuthContext);
};

function useProvideAuth() {
  const [loggedOut, setLoggedOut] = useState(false);

  const logOut = async () => {
    await signOut(auth);
  };

  const logIn = async (): Promise<User> => {
    const credential = await signInWithPopup(auth, new GoogleAuthProvider());
    return credential.user;
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("auth state changed. user is: ", !!user);
      if (!user) setLoggedOut(true);
    });

    return () => unsubscribe();
  }, []);

  return {
    user: auth.currentUser,
    logIn,
    logOut,
    loggedOut,
  };
}
