import { User } from "firebase/auth";
import { ItemViewType } from "./commonTypes";

export interface AuthState {
  currentUser: User;
  logIn: () => void;
  logOut: () => void;
}

export interface UserPreference {
  searchResultItemView?: ItemViewType;
  sidebarVisible?: boolean;
  homepageItemView?: ItemViewType;
}
