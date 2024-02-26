import axios, { AxiosResponse } from "axios";
import { useRouter } from "next/router";
import {
  Dispatch,
  SetStateAction,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  QueryClient,
  QueryKey,
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "react-query";
import { LINK, SUMMON_API_BASE } from "./constants";

import dayjs from "dayjs";
import { User } from "firebase/auth";
import { ApiQueryState } from "./types/apiTypes";
import { UserPreference } from "./types/authTypes";
import { InboxItem, LinkOrSessionArray } from "./types/commonTypes";
import { Link, LinkPayload, UpdateLinkPayload } from "./types/linkTypes";
import { Filter } from "./types/queryTypes";
import { Session, UpdateSessionPayload } from "./types/sessionTypes";
import { useAuth } from "./useAuth";

const linksApibase = `${SUMMON_API_BASE}/links/`;

type OptionsAndPayload = {
  options?: any;
  payload?: any;
};

type CommonAppActions = {
  setLinkForNotesAction?: Dispatch<SetStateAction<Link>>;
  setEditedLinkAction?: Dispatch<SetStateAction<Link>>;
  setEditedSessionAction?: Dispatch<SetStateAction<Session>>;
  setSelectedItemsAction?: Dispatch<SetStateAction<LinkOrSessionArray>>;
  setUserPreferencesAction?: Dispatch<SetStateAction<UserPreference>>;
  setSuccessToastMessage?: Dispatch<SetStateAction<string>>;
  setFailedToastMessage?: Dispatch<SetStateAction<string>>;
  isItemSelected?: (item: Link | Session) => boolean;
};
export const UserPreferenceContext = createContext<UserPreference>({
  searchResultItemView: "LIST",
});

export const CommonActionsContext = createContext<CommonAppActions>({});

export const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

export const useKeyPress = (targetKey: string) => {
  const [keyPressed, setKeyPressed] = useState(false);

  function downHandler({ key }) {
    if (key === targetKey) {
      setKeyPressed(true);
    }
  }

  const upHandler = ({ key }) => {
    if (key === targetKey) {
      setKeyPressed(false);
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", downHandler);
    window.addEventListener("keyup", upHandler);
    return () => {
      window.removeEventListener("keydown", downHandler);
      window.removeEventListener("keyup", upHandler);
    };
  }, []);

  return keyPressed;
};

export const useFilter = (filter) => {
  const { push, query } = useRouter();
  const filters = Array.isArray(query.filter)
    ? query.filter.map((f) => JSON.parse(f))
    : Array.of(JSON.parse(query.filter));

  function applyFilters(filters) {
    const queryParams = filters.map(
      (f) => `filter=${encodeURIComponent(JSON.stringify(f))}`
    );
    const newSearchUrl = `/search?${queryParams.join("&")}`;
    push(newSearchUrl);
  }

  function handleAddFilter() {
    const newFilters = [...filters, filter];
    applyFilters(newFilters);
  }

  function handleRemoveFilter(e) {
    const newFilters = filters.filter(
      (f) => f.value.title !== filter.value.title
    );
    applyFilters(newFilters);
  }

  return [handleAddFilter, handleRemoveFilter];
};

export const useInfiniteApiQuery = <Type extends { nextPage: number }>(
  cacheKey: QueryKey,
  apiPath: string,
  enabled = true,
  queryParams?: string
) => {
  const { currentUser: user } = useAuth();

  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery(
      cacheKey,
      async ({ pageParam = 1 }) => {
        const response = await axios.get(
          `${SUMMON_API_BASE}/${apiPath}?${
            queryParams ? queryParams + "&" : ""
          }pageNumber=${pageParam}`,
          { headers: { idToken: await user?.getIdToken(true) } }
        );
        return response.data as Type;
      },
      {
        getNextPageParam: (lastPage, pages) => lastPage.nextPage,
        enabled: enabled,
        retry: false,
      }
    );

  return { data, error, fetchNextPage, hasNextPage, isFetching };
};

export const useInfinitePublicApiQuery = <Type extends { nextPage: number }>(
  cacheKey: QueryKey,
  apiPath: string,
  enabled = true
) => {
  const { data, error, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery(
      cacheKey,
      async ({ pageParam = 1 }) => {
        const response = await axios.get(
          `${SUMMON_API_BASE}/${apiPath}/?pageNumber=${pageParam}`
        );
        return response.data as Type;
      },
      {
        getNextPageParam: (lastPage, pages) => lastPage.nextPage,
        enabled: enabled,
        retry: false,
      }
    );

  return { data, error, fetchNextPage, hasNextPage, isFetching };
};

export const useApiQuery = <Type>(
  cacheKey: QueryKey,
  urlPath: string,
  misc?: OptionsAndPayload,
  method?: "GET" | "POST"
) => {
  const { currentUser: user } = useAuth();

  const defaultOptions = {
    enabled: !!user,
    retryOnMount: false,
    retryDelay: 5000,
  };

  const { isLoading, error, data, refetch, remove } = useQuery(
    cacheKey,
    async () => {
      let response: AxiosResponse<Type>;
      if (misc && misc.payload) {
        if (method === "GET") {
          response = await axios.get(`${SUMMON_API_BASE}${urlPath}`, {
            params: misc.payload,
            headers: { idToken: await user.getIdToken() },
          });
        } else {
          response = await axios.post(
            `${SUMMON_API_BASE}${urlPath}`,
            misc.payload,
            {
              headers: { idToken: await user.getIdToken() },
            }
          );
        }
      } else {
        response = await axios.get(`${SUMMON_API_BASE}${urlPath}`, {
          headers: { idToken: await user.getIdToken() },
        });
      }
      return response.data;
    },
    misc && misc.options
      ? { ...defaultOptions, ...misc.options }
      : defaultOptions
  );

  return { isLoading, error, data, refetch, remove } as ApiQueryState<Type>;
};

export const useAppliedFilters = () => {
  const router = useRouter();

  let filters: Filter[];
  if (Array.isArray(router.query.filter)) {
    filters = router.query.filter.map((f) => JSON.parse(f));
  } else {
    filters =
      router.query.filter !== undefined
        ? Array.of(JSON.parse(router.query.filter))
        : [];
  }

  return filters;
};

export const useInboxMutation = (
  queryClient: QueryClient,
  itemId: string,
  itemType: string
) => {
  const { currentUser: user } = useAuth();
  const addToInbox = useMutation({
    mutationFn: async () => {
      axios.post(
        `${SUMMON_API_BASE}/inbox`,
        {
          itemId: itemId,
          itemType: itemType,
          unread: true,
        },
        { headers: { idToken: await user.getIdToken() } }
      );
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} added to the inbox`);
      queryClient.invalidateQueries({ queryKey: "inbox" });
    },
  });

  const removeFromInbox = useMutation({
    mutationFn: async () => {
      axios.delete(`${SUMMON_API_BASE}/inbox?itemId=${itemId}`, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} removed from the inbox`);
      queryClient.invalidateQueries({ queryKey: "inbox" });
    },
  });

  return { addToInbox, removeFromInbox };
};

export const useBulkAddToInboxMutation = () => {
  const { currentUser: user } = useAuth();

  const bulkAddToInbox = useMutation({
    mutationFn: async (items: Array<Link | Session>) => {
      const inboxItems = items.map((item) => ({
        itemId: item.id,
        itemType: item.itemType,
        unread: true,
      }));
      axios.post(
        `${SUMMON_API_BASE}/inbox/bulk`,
        {
          items: inboxItems,
        },
        { headers: { idToken: await user.getIdToken() } }
      );
    },
    onSuccess: () => {
      alert("Items have been added to Inbox");
    },
  });

  const bulkRemoveFromInbox = useMutation({
    mutationFn: async (items: InboxItem[]) => {
      axios.delete(`${SUMMON_API_BASE}/inbox/bulk`, {
        data: { itemIds: items.map((item) => item.id) },
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      alert("Items have been removed from Inbox");
    },
  });

  return { bulkAddToInbox, bulkRemoveFromInbox };
};

export const usePinMutation = (queryClient, itemId, itemType) => {
  const { currentUser: user } = useAuth();

  const pinItem = useMutation({
    mutationFn: async () => {
      axios.post(
        `${SUMMON_API_BASE}/pins`,
        {
          itemId: itemId,
          itemType: itemType,
        },
        { headers: { idToken: await user.getIdToken() } }
      );
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} has been pinned`);
      queryClient.invalidateQueries({
        queryKey: [`${itemType === LINK ? "links" : "sessions"}`, "homepage"],
      });
    },
  });

  const unpinItem = useMutation({
    mutationFn: async () => {
      axios.delete(
        `${SUMMON_API_BASE}/pins?itemId=${itemId}&itemType=${itemType}`,
        {
          headers: { idToken: await user.getIdToken() },
        }
      );
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} has been unpinned`);
      queryClient.invalidateQueries({
        queryKey: [`${itemType === LINK ? "links" : "sessions"}`, "homepage"],
      });
    },
  });

  return { pinItem, unpinItem };
};

export const useUserPreferenceMutation = (queryClient: QueryClient) => {
  const { currentUser: user } = useAuth();
  const updateUserPreference = useMutation({
    mutationFn: async (preference: { name: string; value: any }) => {
      await axios.post(
        `${SUMMON_API_BASE}/user/preferences`,
        { name: preference.name, value: preference.value },
        { headers: { idToken: await user.getIdToken() } }
      );
    },
    onError: (error) => {
      console.log("Error occured while updating user preference: ", error);
    },
  });

  return { updateUserPreference };
};

export const useLinkMutation = (queryClient: QueryClient) => {
  const { currentUser: user } = useAuth();
  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);
  const saveLink = useMutation({
    mutationFn: async (link: LinkPayload) => {
      axios.post(`${SUMMON_API_BASE}/links`, link, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  const updateLink = useMutation({
    mutationFn: async (link: UpdateLinkPayload) => {
      axios.put(`${SUMMON_API_BASE}/links`, link, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  const deleteLink = useMutation({
    mutationFn: async (linkId: string) => {
      await axios.delete(linksApibase + linkId, await getHeaders(user));
    },
    onSuccess: () => {
      setSuccessToastMessage("Link has been deleted");
    },
    onError: () => {
      setFailedToastMessage("Failed to delete link");
    },
  });

  return { saveLink, updateLink, deleteLink };
};

const getHeaders = async (user: User) => ({
  headers: { idToken: await user.getIdToken() },
});

export const useLinkMixMutation = () => {
  const { currentUser: user } = useAuth();
  const queryClient = useQueryClient();
  const saveLinkMix = useMutation({
    mutationFn: async (linkMix: any) => {
      axios.post(`${SUMMON_API_BASE}/linkMixes`, linkMix, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "linkMixes" });
    },
  });

  const updateLinkMix = useMutation({
    mutationFn: async (linkMix: any) => {
      axios.put(`${SUMMON_API_BASE}/linkMixes`, linkMix, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "linkMixes" });
    },
  });

  return { saveLinkMix, updateLinkMix };
};

export const useSessionMutation = (queryClient: QueryClient) => {
  const { currentUser: user } = useAuth();
  const updateSession = useMutation({
    mutationFn: async (session: UpdateSessionPayload) => {
      axios.put(`${SUMMON_API_BASE}/sess`, session, {
        headers: { idToken: await user.getIdToken() },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  return { updateSession };
};

export const useNoteMutation = () => {
  const { currentUser: user } = useAuth();
  const addNote = useMutation({
    mutationFn: async (note: any) => {
      axios.put(`${SUMMON_API_BASE}/notes`, note, {
        headers: { idToken: await user.getIdToken() },
      });
    },
  });
};

export const getItemsGroupedAndSortedByMonths = <T extends Link | Session>(
  items: T[]
) => {
  const itemsByMonths: { [month: string]: T[] } = items?.reduce(
    (accumulator, currentObject) => {
      const monthKey = dayjs(currentObject.createdOn).format("MMMM YYYY");
      const currGroup = accumulator[monthKey] ?? [];
      return { ...accumulator, [monthKey]: [...currGroup, currentObject] };
    },
    {}
  );

  return Object.entries(itemsByMonths)
    .sort((a, b) => dayjs(b[0]).unix() - dayjs(a[0]).unix())
    .map(([month, items]) => ({ month, items }));
};
