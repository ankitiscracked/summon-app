import { Link } from "./linkTypes";
import { Session } from "./sessionTypes";

export type FilterType = "Tag" | "Topic" | "Publisher" | "Author";

type FilterValue = {
  title: string;
};

export interface Filter {
  type: FilterType;
  value: FilterValue;
  count?: number;
}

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
