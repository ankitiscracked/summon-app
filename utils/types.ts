import { User } from "firebase/auth";
import { Dispatch, SetStateAction } from "react";
import { Descendant, string } from "slate";
import z from "zod";

export type ItemType =
  | "LINK"
  | "SESSION"
  | "TAG"
  | "TOPIC"
  | "LINKMIX"
  | "NOTE";
export type FilterType = "Tag" | "Topic" | "Publisher" | "Author";
type TimeGroup = "today" | "yesterday" | "earlierThisWeek" | "earlierThisMonth";
type ViewContext = "GENERAL" | "LINK" | "SESSION" | "INBOX";
type RenderDirection = "top" | "right" | "bottom" | "left";
type MediaType = "IMAGE" | "VIDEO" | "AUDIO";

type ColoredTag = {
  name: string;
  bgColor: string;
  fgColor: string;
};

export interface AuthState {
  user: User;
  logIn: () => void;
  logOut: () => void;
  loggedOut: boolean;
  setLoggedOut: Dispatch<SetStateAction<boolean>>;
}

export interface ApiQueryState<Type> {
  isLoading: boolean;
  error: unknown;
  data: Type;
  refetch: any;
  remove: () => void;
}

export interface LinkMetadata {
  author?: string;
  data?: string;
  description?: string;
  image?: string;
  logo?: string;
  publisher?: string;
  video?: string;
  audio?: string;
  lang?: string;
  title?: string;
}

export interface Link extends StreamItem {
  id: string;
  title: string;
  url: string;
  topic?: ColoredTag;
  tags?: ColoredTag[];
  note?: string;
  openCount: number;
  sharedCount?: number;
  createdOn: number;
  lastOpenedOn: number;
  itemType: ItemType;
  metadata: LinkMetadata;
  userId: string;
  mediaType: MediaType;
}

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

type FilterValue = {
  title: string;
};

export interface Filter {
  type: FilterType;
  value: FilterValue;
  count?: number;
}

export type RecentLinksData = {
  data: Link[];
  errorMessage: string;
};

export type RecentSesssionsData = {
  data: Session[];
  errorMessage: string;
};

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

export interface Sessions {
  pinned: PinItem[];
  timeGroupedSessions: Record<TimeGroup, Session[]>;
}

export interface Links {
  pinned: PinItem[];
  timeGroupedLinks: Record<TimeGroup, Link[]>;
}

export interface Streams {
  top: Stream[];
  recent: Stream[];
}

export type LinkItemData = {
  link: Link;
  padding: number;
  parentId?: string;
  viewContext?: ViewContext;
  setSelectedItems?: SelectItemsAction;
  isSelected?: (link: Link) => boolean;
  setEditedLink?: EditedLinkAction;
  viewType: string;
  setLinkForNotes?: Dispatch<SetStateAction<Link>>;
};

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

export interface FuzzyMultiSearchResult {
  links?: Link[];
  sessions?: Session[];
  topics?: Topic[];
  tags?: Tag[];
  linkMixes?: LinkMix[];
}

export type CommandResultItem = Link | Session | Topic | Tag;

type RelatedFilter =
  | "relatedTags"
  | "relatedTopics"
  | "relatedPublishers"
  | "relatedAuthors";

export type FilterMetadata = Record<RelatedFilter, Filter[]>;

export type SearchResult = {
  data: Array<Link | Session>;
  filterMetadata: FilterMetadata;
};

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

export const LinkFormSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Link title must be atleast 3 characters." }),
  url: z
    .string()
    .min(14, { message: "A valid URL must contain more than 14 characters." }),
  topic: SelectSchema.optional(),
  tags: z
    .array(SelectSchema)
    .max(5, { message: "Maximum of 5 tags are allowed." })
    .optional(),
});
export type LinkFormData = z.infer<typeof LinkFormSchema>;

export const LinkMixFormSchema = z.object({
  title: z.string().min(3, { message: "Title must be atleast 3 characters." }),
  description: z
    .string()
    .min(10, { message: "Description must be more than 10 characters." })
    .max(100, {
      message: "Link mix description must be less than 100 characters.",
    }),
});

export type LinkMixFormData = z.infer<typeof LinkMixFormSchema>;

const StreamSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string().optional(),
});

const NoteSchema = z.object({
  chunks: z.string().array().min(1),
});

export type SelectStream = z.infer<typeof StreamSchema>;

export const QuickNoteFormSchema = z.object({
  note: NoteSchema,
  stream: StreamSchema,
});

export type QuickNoteFormData = z.infer<typeof QuickNoteFormSchema>;

export interface LinkPayload {
  title: string;
  url: string;
  topic?: string;
  tags?: string[];
}

export interface UpdateLinkPayload {
  id: string;
  title: string;
  topic?: string;
  tags?: string[];
}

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

export type IsItemSelected = (item: Link | Session) => boolean;
export type SelectItemsAction = Dispatch<SetStateAction<Array<Link | Session>>>;
export type EditedLinkAction = Dispatch<SetStateAction<Link>>;
export type EditedSessionAction = Dispatch<SetStateAction<Session>>;
export type LinkOrSessionArray = Array<Link | Session>;

export type ActionType =
  | "OPENED"
  | "UPDATED"
  | "DELETED"
  | "INBOXED"
  | "PINNED";
export type AppComponent =
  | "COMMAD_BAR"
  | "ADVANCED_SEARCH"
  | "RECENTS_TAB"
  | "INBOX_TAB"
  | "LINKS_TAB";
type TimeRange = "DAY" | "WEEK" | "MONTH" | "YEAR";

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

export type NoteType = "LINK" | "SESSION" | "LINK_BUNDLE";

export interface LinkMix {
  id: string;
  title: string;
  description: string;
  linkIds: string[];
  links?: Link[];
  createdOn?: number;
  updatedOn?: number;
  released: boolean;
  releasedOn?: number;
  views?: number;
  hearts?: number;
  bgColor: string;
  fgColor: string;
}

export interface LinkMixPayload {
  title: string;
  description: string;
  linkIds: string[];
  released: boolean;
}
export type LinkMixesResult = {
  recent: LinkMix[];
  rest: LinkMix[];
};

export interface Note extends StreamItem {
  chunks: string[];
  bgColor?: string;
  fgColor?: string;
  updatedOn?: number;
}

export interface UserPreference {
  searchResultItemView?: "LIST" | "CARD" | "GRID";
  sidebarVisible?: boolean;
  homepageItemView?: "LIST" | "CARD";
}

export type StreamItemType = "LINK" | "SNIPPET" | "IMAGE" | "NOTE";
export interface StreamItem {
  createdOn?: number;
  type?: StreamItemType;
}
export interface Stream {
  id: string;
  title: string;
  items: StreamItem[];
  bgColor: string;
  fgColor: string;
}
export interface StreamImage extends StreamItem {
  url: string;
  sourceUrl: string;
  note: Note;
}

export interface StreamSnippet extends StreamItem {
  chunks: string[];
  note: Note;
  sourceUrl: string;
}

export interface Image extends StreamItem {
  url: string;
  sourceUrl: string;
  note: Note;
  createdOn: number;
}

export interface Snippet extends StreamItem {
  chunks: string[];
  note: Note;
  createdOn: number;
  sourceUrl: string;
}

export interface StreamPayload {
  link?: Pick<Link, "title" | "url" | "note" | "createdOn">;
  image?: Image;
  snippet?: Snippet;
  note?: Note;
  linkIds?: string[];
  noteIds?: string[];
}
export interface SaveStreamPayload extends StreamPayload {
  title: string;
}

export interface UpdateStreamPayload extends StreamPayload {
  streamId: string;
}
