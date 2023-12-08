import { User } from "firebase/auth";
import { Dispatch, SetStateAction } from "react";

export interface AuthState {
  user: User;
  logIn: () => void;
  logOut: () => void;
  loggedOut: boolean;
  setLoggedOut: Dispatch<SetStateAction<boolean>>;
}

export interface UserPreference {
  searchResultItemView?: "LIST" | "CARD" | "GRID";
  sidebarVisible?: boolean;
  homepageItemView?: "LIST" | "CARD";
}
