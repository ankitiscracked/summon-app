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
  const [user, setUser] = useState<User>(null);

  const logOut = () => {
    signOut(auth);
  };

  const logIn = () => {
    signInWithPopup(auth, new GoogleAuthProvider());
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setLoggedOut(true);
        setUser(null);
      } else {
        setUser(user);
      }
    });

    return () => unsubscribe();
  }, []);

  return {
    user,
    logIn,
    logOut,
    loggedOut,
    setLoggedOut,
  };
}
