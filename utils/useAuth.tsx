import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from "firebase/auth";
import { createContext, useContext, useEffect, useState } from "react";
import SummonSplashScreen from "../components/common/SummonSplashScreen";
import { firebaseAuth as auth } from "../data/firebase";
import { AuthState } from "./types/authTypes";

const AuthContext = createContext<AuthState | null>(null);

export const useAuth = () => {
  return useContext(AuthContext);
};

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState<User>(null);
  const [isLoading, setIsLoading] = useState(true);

  const logOut = async () => {
    await signOut(auth);
  };

  const logIn = async () => {
    await signInWithPopup(auth, new GoogleAuthProvider());
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (loggedInUser) => {
      console.log("user on auth state change: ", loggedInUser);
      setCurrentUser(loggedInUser);
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ currentUser, logIn, logOut }}>
      {isLoading ? <SummonSplashScreen /> : children}
    </AuthContext.Provider>
  );
}
