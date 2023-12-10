import { z } from "zod";
import {
  ColoredTag,
  ItemType,
  PinItem,
  SelectSchema,
  TimeGroup,
  ViewContext,
} from "./commonTypes";
import { EditedSessionAction, SelectItemsAction } from "./userActionTypes";

export interface SessionLink {
  index: number;
  muted: boolean;
  title: string;
  url: string;
}
export interface TabGroup {
  id: string;
  title: string;
  color: string;
  collapsed: boolean;
  links: SessionLink[];
}

export interface LinkBundle {
  hostname: string;
  links: SessionLink[];
}

export interface Session {
  id: string;
  title: string;
  tags?: ColoredTag[];
  note?: string;
  miscLinks?: SessionLink[];
  tabGroups: TabGroup[];
  linkBundles: LinkBundle[];
  createdOn: number;
  lastOpenedOn: number;
  openCount: number;
  itemType: ItemType;
  userId: string;
  bgColor: string;
  fgColor: string;
}

export type RecentSesssionsData = {
  data: Session[];
  errorMessage: string;
};

export interface Sessions {
  pinned: PinItem[];
  timeGroupedSessions: Record<TimeGroup, Session[]>;
}

export type SessionItemData = {
  session: Session;
  padding: number;
  parentId?: string;
  viewContext?: ViewContext;
  setSelectedItems?: SelectItemsAction;
  isSelected?: (session: Session) => boolean;
  setEditedSession?: EditedSessionAction;
  viewType: string;
};

export const UpdateSessionFormSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Session title must be atleast 3 characters." }),
  tags: z
    .array(SelectSchema)
    .max(5, { message: "Maximum of 5 tags are allowed." })
    .optional(),
});

export type UpdateSessionFormData = z.infer<typeof UpdateSessionFormSchema>;

export interface UpdateSessionPayload {
  id: string;
  title: string;
  tags?: string[];
}

export interface HomepageSessionsResult {
  pinned: Session[];
  timed: Session[];
  nextPage: number;
}
