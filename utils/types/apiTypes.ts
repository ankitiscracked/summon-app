import { Tag, Topic } from "./commonTypes";
import { Link, LinkMix } from "./linkTypes";
import { Session } from "./sessionTypes";

export interface ApiQueryState<Type> {
  isLoading: boolean;
  error: unknown;
  data: Type;
  refetch: unknown;
  remove: () => void;
}

export interface FuzzyMultiSearchResult {
  links?: Link[];
  sessions?: Session[];
  topics?: Topic[];
  tags?: Tag[];
  linkMixes?: LinkMix[];
}
