import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithPopup,
  signOut,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { flatMap } from "lodash";
import { createContext, useContext, useEffect, useState } from "react";

const firebaseConfig = {
  apiKey: "AIzaSyDPABdE58R0bhQKqoCI7j3kQW7I4LjwqyU",
  authDomain: "fiveyears-39601.firebaseapp.com",
  projectId: "fiveyears-39601",
  storageBucket: "fiveyears-39601.appspot.com",
  messagingSenderId: "892064889623",
  appId: "1:892064889623:web:e5a18eff4dc4643e64d552",
  measurementId: "G-GPJK3X51ME",
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);

const authContext = createContext();

export function ProvideAuth({ children }) {
  const auth = useProvideAuth();
  return <authContext.Provider value={auth}>{children}</authContext.Provider>;
}

export const useAuth = () => {
  return useContext(authContext);
};

function useProvideAuth() {
  const [user, setUser] = useState(null);
  const [loggedOut, setLoggedOut] = useState(false);

  const logOut = () => {
    signOut(auth).then(setUser(false));
  };

  const logIn = () => {
    signInWithPopup(auth, new GoogleAuthProvider()).then((response) => {
      setUser(response.user);
      return response.user;
    });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setLoggedOut(false);
      } else {
        setUser(false);
        setLoggedOut(true);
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
