import { z } from "zod";
import { Link } from "./linkTypes";

export interface Streams {
  top: Stream[];
  recent: Stream[];
}

export const StreamSchema = z.object({
  label: z.string(),
  value: z.string(),
  id: z.string().optional(),
});

export type SelectStream = z.infer<typeof StreamSchema>;

export interface Note extends StreamItem {
  chunks: string[];
  bgColor?: string;
  fgColor?: string;
  updatedOn?: number;
}

export type StreamItemType = "LINK" | "SNIPPET" | "IMAGE" | "NOTE";

export interface StreamItem {
  id: string;
  createdOn?: number;
  type?: StreamItemType;
}
export interface Stream {
  id: string;
  title: string;
  description: string;
  items: StreamItem[];
  bgColor: string;
  fgColor: string;
  createdOn: number;
  published: boolean;
  publishUrl: string;
  publishedUuid: string;
  totalItems?: number;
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
