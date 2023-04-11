import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
  UserCredential,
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
  const [user, setUser] = useState<User | null>();
  const [loggedOut, setLoggedOut] = useState(false);

  const logOut = () => {
    signOut(auth).then(() => setUser(null));
  };

  const logIn = () => {
    signInWithPopup(auth, new GoogleAuthProvider()).then(
      (response: UserCredential) => {
        setUser(response.user);
        return response.user;
      }
    );
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) setLoggedOut(true);
      else {
        setUser(user);
        setLoggedOut(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return {
    user,
    logIn,
    logOut,
    loggedOut,
  };
}
