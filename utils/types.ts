import { User } from "firebase/auth";

export interface AuthState {
  user: User;
  logIn: () => void;
  logOut: () => void;
  loggedOut: boolean;
}

export interface ApiQueryState<Type> {
  isLoading: boolean;
  error: unknown;
  data: Type;
  refetch: any;
  remove: () => void;
}

export type ItemType = "LINK" | "SESSION" | "TAG" | "TOPIC";
export type FilterType = "Tag" | "Topic" | "Publisher" | "Author";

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
}

export interface Link {
  id: string;
  title: string;
  url: string;
  topic?: string;
  tags?: string[];
  note?: string;
  openCount: number;
  sharedCount?: number;
  createdOn: number;
  lastOpenedOn: number;
  itemType: ItemType;
  metadata: LinkMetadata;
  userId: string;
}

export interface Topic {
  id: string;
  title: string;
  createdOn: number;
  lastOpenedOn: number;
  itemType: ItemType;
  itemsCount: number;
  userId: string;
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
}

export interface TagItem extends Tag {
  links: Link[];
  sessions: Session[];
}

export interface TabGroup {
  id: string;
  title: string;
  color: string;
  collapsed: boolean;
  links: Pick<Link, "title" | "url">[];
}

export interface LinkBundle {
  hostname: string;
  links: Pick<Link, "title" | "url">[];
}

export interface Session {
  id: string;
  title: string;
  tags?: string[];
  note?: string;
  miscLinks?: Pick<Link, "title" | "url">[];
  tabGroups: TabGroup[];
  linkBundles: LinkBundle[];
  createdOn: number;
  lastOpenedOn: number;
  openCount: number;
  itemType: ItemType;
  userId: string;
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

type TimeGroup = "today" | "yesterday" | "earlierThisWeek" | "earlierThisMonth";

export interface Sessions {
  pinned: PinItem[];
  timeGroupedSessions: Record<TimeGroup, Session[]>;
}

export interface Links {
  pinned: PinItem[];
  timeGroupedLinks: Record<TimeGroup, Link[]>;
}

type ViewContext = "GENERAL" | "LINK" | "SESSION" | "INBOX";
type RenderDirection = "top" | "right" | "bottom" | "left";

export type LinkItemData = {
  link: Link;
  padding: number;
  parentId?: string;
  viewContext?: ViewContext;
};

export type SessionItemData = {
  session: Session;
  padding: number;
  parentId?: string;
  viewContext?: ViewContext;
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
