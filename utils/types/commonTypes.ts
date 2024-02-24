import { z } from "zod";
import { Link, RecentLinksData } from "./linkTypes";
import { RecentSesssionsData, Session } from "./sessionTypes";
import { StreamSchema } from "./streamTypes";

export type ItemType =
  | "LINK"
  | "SESSION"
  | "TAG"
  | "TOPIC"
  | "LINKMIX"
  | "NOTE"
  | "STREAM"
  | "LINKMIX_LINK"
  | "STREAM_LINK";

export type TimeGroup =
  | "today"
  | "yesterday"
  | "earlierThisWeek"
  | "earlierThisMonth";

export type ViewContext =
  | "LINKS_TAB"
  | "SESSIONS_TAB"
  | "INBOX_TAB"
  | "STREAM_PAGE"
  | "LINKMIX_PAGE";

export type ItemViewType = "LIST" | "CARD" | "GRID";

type RenderDirection = "top" | "right" | "bottom" | "left";
export type MediaType = "IMAGE" | "VIDEO" | "AUDIO";

export type ColoredTag = {
  name: string;
  bgColor: string;
  fgColor: string;
};

export interface Topic {
  id: string;
  title: string;
  createdOn: number;
  lastOpenedOn: number;
  itemType: ItemType;
  itemsCount: number;
  userId: string;
  bgColor: string;
  fgColor: string;
}

export interface TopicItem extends Topic {
  links: Link[];
}

export interface Tag {
  id: string;
  title: string;
  createdOn: number;
  lastOpenedOn: number;
  itemType: ItemType;
  itemsCount: number;
  userId: string;
  bgColor: string;
  fgColor: string;
}

export interface TagItem extends Tag {
  links: Link[];
  sessions: Session[];
}

export type RecentTopicsData = {
  data: TopicItem[];
  errorMessage: string;
};

export type RecentTagsData = {
  data: TagItem[];
  errorMessage: string;
};

export interface RecentItems {
  links: RecentLinksData;
  sessions: RecentSesssionsData;
  topics: RecentTopicsData;
  tags: RecentTagsData;
}

export interface InboxItem {
  id: string;
  addedOn: number;
  itemType: ItemType;
  remindOn?: number;
  unread: boolean;
  item: Link | Session;
  userId: string;
}

export interface PinItem {
  id: string;
  pinnedOn?: number;
  itemType: ItemType;
  item: Link | Session;
  userId: string;
}

export type ItemDropdown = {
  renderDirection?: RenderDirection;
  itemId: string;
  itemType: ItemType;
  viewContext: ViewContext;
};

export type ActionItem = {
  title: string;
  action: () => void;
};

export type CommandResultItem = Link | Session | Topic | Tag;

export type RecentItemsData =
  | RecentLinksData
  | RecentSesssionsData
  | RecentTagsData
  | RecentTopicsData;

export type ItemsArray = Array<Link | Session | TagItem | TopicItem>;

export const SelectSchema = z.object({
  label: z.string(),
  value: z.string(),
});

export type TopicOption = z.infer<typeof SelectSchema>;

const NoteSchema = z.object({
  chunks: z.string().array().min(1),
});

export const QuickNoteFormSchema = z.object({
  note: NoteSchema,
  stream: StreamSchema,
});

export type QuickNoteFormData = z.infer<typeof QuickNoteFormSchema>;

export type LinkOrSessionArray = Array<Link | Session>;

export type AppComponent =
  | "COMMAD_BAR"
  | "ADVANCED_SEARCH"
  | "RECENTS_TAB"
  | "INBOX_TAB"
  | "LINKS_TAB";

export type TimeRange = "DAY" | "WEEK" | "MONTH" | "YEAR";

export type NoteType = "LINK" | "SESSION" | "LINK_BUNDLE";

export type OptionItemType = "STREAM" | "TOPIC" | "TAG" | "LINKMIX";

export const ExistingOptionSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string(),
});

export type ExistingOption = z.infer<typeof ExistingOptionSchema>;

export type ItemTypeToApiBase = {
  [key in ItemType]: string;
};

export interface Note {
  chunks: string[];
  createdOn: number;
  updatedOn: number;
}

export interface PagedSearchResults {
  items: Array<Link | Session>;
  nextPage: number;
}
