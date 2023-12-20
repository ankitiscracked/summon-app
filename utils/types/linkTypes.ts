import { Dispatch, SetStateAction } from "react";
import { z } from "zod";
import {
  ColoredTag,
  ItemType,
  MediaType,
  PinItem,
  SelectSchema,
  TimeGroup,
  ViewContext,
} from "./commonTypes";
import { StreamItem } from "./streamTypes";
import { EditedLinkAction, SelectItemsAction } from "./userActionTypes";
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

export type RecentLinksData = {
  data: Link[];
  errorMessage: string;
};
export interface Links {
  pinned: PinItem[];
  timeGroupedLinks: Record<TimeGroup, Link[]>;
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
  itemType: ItemType;
  coverImage: string;
}
export interface LinkMixPayload {
  title: string;
  description: string;
  linkIds: string[];
  released: boolean;
}

export type LinkMixesResult = {
  top: LinkMix[];
  recent: LinkMix[];
};

export interface HomepageLinksResult {
  pinned: Link[];
  timed: Link[];
  nextPage: number;
}
