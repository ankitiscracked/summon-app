import { User } from "firebase/auth";
import { Dispatch, SetStateAction } from "react";

export interface AuthState {
  isLoading: boolean;
  user: User;
  logIn: () => void;
  logOut: () => void;
}

export interface UserPreference {
  searchResultItemView?: "LIST" | "CARD" | "GRID";
  sidebarVisible?: boolean;
  homepageItemView?: "LIST" | "CARD";
}
