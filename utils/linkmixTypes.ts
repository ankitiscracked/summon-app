import { Link } from "./types/linkTypes";

export interface LinkMixLink
  extends Omit<Link, "title" | "userId" | "topics" | "tags"> {
  title?: string;
}
