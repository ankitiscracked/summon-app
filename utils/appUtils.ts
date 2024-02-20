import { Dispatch, SetStateAction, createContext } from "react";
import { LINK, LINKMIX, SESSION, STREAM, TAG, TOPIC } from "./constants";
import { ItemTypeToApiBase } from "./types/commonTypes";
import { StreamItemType } from "./types/streamTypes";

export const checkHttpUrl = (text: string) => {
  let givenURL;
  try {
    givenURL = new URL(text);
  } catch (error) {
    return false;
  }
  return givenURL.protocol === "http:" || givenURL.protocol === "https:";
};

export const LinkActionsContext = createContext<{
  selectedLinkIds: string[];
  setSelectedLinkIds: Dispatch<SetStateAction<string[]>>;
  isLinkSelected: (linkId: string) => boolean;
}>(null);

export const SessionActionsContext = createContext<{
  selectedSessionIds: string[];
  setSelectedSessionIds: Dispatch<SetStateAction<string[]>>;
  isSessionSelected: (sessionId: string) => boolean;
}>(null);

export const LinkMixContext = createContext<{
  mixId: string;
  selectedLinkIds: string[];
  setSelectedLinkIds: Dispatch<SetStateAction<string[]>>;
  isLinkSelected: (linkId: string) => boolean;
}>(null);

export interface SelectedStreamItem {
  id: string;
  type: StreamItemType;
}

export const StreamContext = createContext<{
  streamId: string;
  selectedItems: SelectedStreamItem[];
  setSelectedItems: Dispatch<SetStateAction<SelectedStreamItem[]>>;
  isItemSelected: (itemId: string) => boolean;
}>(null);

export const itemTypeToApiBaseMap: Partial<ItemTypeToApiBase> = {
  [LINK]: "links",
  [SESSION]: "sess",
  [TOPIC]: "topics",
  [TAG]: "tags",
  [LINKMIX]: "linkmixes",
  [STREAM]: "streams",
};
