import { useRouter } from "next/router";
import { useEffect } from "react";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../data/firebase";
import CommandPallete from "./CommandPallete";

export default function Layout({ children }) {
  return (
    <>
      <CommandPallete />
      {children}
    </>
  );
}
