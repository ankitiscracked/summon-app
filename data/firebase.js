import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDPABdE58R0bhQKqoCI7j3kQW7I4LjwqyU",
  authDomain: "fiveyears-39601.firebaseapp.com",
  projectId: "fiveyears-39601",
  storageBucket: "fiveyears-39601.appspot.com",
  messagingSenderId: "892064889623",
  appId: "1:892064889623:web:e5a18eff4dc4643e64d552",
  measurementId: "G-GPJK3X51ME",
};

let _firebaseApp;

export function firebaseApp() {
  if (!_firebaseApp) {
    _firebaseApp = initializeApp(firebaseConfig);
  }

  return _firebaseApp;
}

export const auth = getAuth(firebaseApp());
