import { Dispatch, SetStateAction } from "react";
import { AppComponent, ItemType, TimeRange } from "./commonTypes";
import { Link } from "./linkTypes";
import { Session } from "./sessionTypes";

export type ActionType =
  | "OPENED"
  | "UPDATED"
  | "DELETED"
  | "INBOXED"
  | "PINNED";

export interface ItemAction {
  itemId: string;
  itemType: ItemType;
  actionType: ActionType;
  appComponent: AppComponent;
}

export interface ItemActionsQuery {
  itemType: ItemType;
  actionType: ActionType;
  appComponent?: AppComponent;
  timeRange?: TimeRange;
  timeRanges?: TimeRange[];
}

export type ItemActionResult = Record<TimeRange, string>;

export type IsItemSelected = (item: Link | Session) => boolean;
export type SelectItemsAction = Dispatch<SetStateAction<Array<Link | Session>>>;
export type EditedLinkAction = Dispatch<SetStateAction<Link>>;
export type EditedSessionAction = Dispatch<SetStateAction<Session>>;
