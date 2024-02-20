import { User } from "firebase/auth";
import { Dispatch, SetStateAction } from "react";
import { ItemViewType } from "./commonTypes";

export interface AuthState {
  isLoading: boolean;
  user: User;
  logIn: () => void;
  logOut: () => void;
}

export interface UserPreference {
  searchResultItemView?: ItemViewType;
  sidebarVisible?: boolean;
  homepageItemView?: ItemViewType;
}
