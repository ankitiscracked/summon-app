import { Link } from "./types/linkTypes";

export interface LinkMixLink
  extends Omit<
    Link,
    "title" | "openCount" | "updatedOn" | "userId" | "topics" | "tags"
  > {
  title?: string;
}
