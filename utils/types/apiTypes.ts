import { AxiosError } from "axios";
import { Tag, Topic } from "./commonTypes";
import { Link, LinkMix } from "./linkTypes";
import { Session } from "./sessionTypes";
import { Stream } from "./streamTypes";

export interface ApiQueryState<Type> {
  isLoading: boolean;
  error: AxiosError;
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
  streams?: Stream[];
}
