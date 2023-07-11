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
  useMutation,
  useQuery,
  useQueryClient,
} from "react-query";
import { LINK, SUMMON_API_BASE } from "./constants";
import {
  ApiQueryState,
  Filter,
  InboxItem,
  Link,
  LinkPayload,
  Session,
  UpdateLinkPayload,
  UpdateSessionPayload,
} from "./types";
import { useAuth } from "./useAuth";

type OptionsAndPayload = {
  options?: any;
  payload?: any;
};

type CommonAppActions = {
  dispatches?: Dispatch<SetStateAction<any>>[];
  functions?: [(item: Link | Session) => boolean];
};
export const UserPreferenceContext = createContext<Record<string, any>>({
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

export const useApiQuery = <Type>(
  cacheKey: QueryKey,
  urlPath: string,
  misc?: OptionsAndPayload,
  method?: "GET" | "POST"
) => {
  const { user } = useAuth();
  const { isLoading, error, data, refetch, remove } = useQuery(
    cacheKey,
    async () => {
      let response: AxiosResponse<Type>;
      if (misc && misc.payload) {
        if (method === "GET") {
          response = await axios.get(`${SUMMON_API_BASE}${urlPath}`, {
            params: misc.payload,
            headers: { idToken: await user.getIdToken(true) },
          });
        } else {
          response = await axios.post(
            `${SUMMON_API_BASE}${urlPath}`,
            misc.payload,
            {
              headers: { idToken: await user.getIdToken(true) },
            }
          );
        }
      } else {
        response = await axios.get(`${SUMMON_API_BASE}${urlPath}`, {
          headers: { idToken: await user.getIdToken(true) },
        });
      }
      return response.data;
    },
    misc && misc.options
      ? misc.options
      : {
          enabled: !!user,
          refetchOnMount: false,
          retryOnMount: false,
          retryDelay: 5000,
        }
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

export const useInboxMutation = (queryClient, itemId, itemType) => {
  const { user } = useAuth();
  const addToInbox = useMutation({
    mutationFn: async () => {
      axios.post(
        `${SUMMON_API_BASE}/inbox`,
        {
          itemId: itemId,
          itemType: itemType,
          unread: true,
        },
        { headers: { idToken: await user.getIdToken(true) } }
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
        headers: { idToken: await user.getIdToken(true) },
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
  const { user } = useAuth();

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
        { headers: { idToken: await user.getIdToken(true) } }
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
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      alert("Items have been removed from Inbox");
    },
  });

  return { bulkAddToInbox, bulkRemoveFromInbox };
};

export const usePinMutation = (queryClient, itemId, itemType) => {
  const { user } = useAuth();

  const pinItem = useMutation({
    mutationFn: async () => {
      axios.post(
        `${SUMMON_API_BASE}/pins`,
        {
          itemId: itemId,
          itemType: itemType,
        },
        { headers: { idToken: await user.getIdToken(true) } }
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
          headers: { idToken: await user.getIdToken(true) },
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
  const { user } = useAuth();
  const updateUserPreference = useMutation({
    mutationFn: async (preference: { name: string; value: any }) => {
      await axios.post(
        `${SUMMON_API_BASE}/user/preferences`,
        { name: preference.name, value: preference.value },
        { headers: { idToken: await user.getIdToken(true) } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "userPreferences" });
    },
    onError: (error) => {
      console.log("error while updating user preference: ", error);
    },
  });

  return { updateUserPreference };
};

export const useLinkMutation = (queryClient: QueryClient) => {
  const { user } = useAuth();
  const saveLink = useMutation({
    mutationFn: async (link: LinkPayload) => {
      axios.post(`${SUMMON_API_BASE}/links`, link, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  const updateLink = useMutation({
    mutationFn: async (link: UpdateLinkPayload) => {
      axios.put(`${SUMMON_API_BASE}/links`, link, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  return { saveLink, updateLink };
};

export const useLinkMixMutation = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const saveLinkMix = useMutation({
    mutationFn: async (linkMix: any) => {
      axios.post(`${SUMMON_API_BASE}/linkMixes`, linkMix, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "linkMixes" });
    },
  });

  const updateLinkMix = useMutation({
    mutationFn: async (linkMix: any) => {
      axios.put(`${SUMMON_API_BASE}/linkMixes`, linkMix, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "linkMixes" });
    },
  });

  return { saveLinkMix, updateLinkMix };
};

export const useSessionMutation = (queryClient: QueryClient) => {
  const { user } = useAuth();
  const updateSession = useMutation({
    mutationFn: async (session: UpdateSessionPayload) => {
      axios.put(`${SUMMON_API_BASE}/sess`, session, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "recentItems" });
    },
  });

  return { updateSession };
};

export const useNoteMutation = () => {
  const { user } = useAuth();
  const addNote = useMutation({
    mutationFn: async (note: any) => {
      axios.put(`${SUMMON_API_BASE}/notes`, note, {
        headers: { idToken: await user.getIdToken(true) },
      });
    },
  });
};

export const useContextItems = () => {
  const { dispatches, functions } = useContext(CommonActionsContext);
  const [setLinkForNotes, setEditedLink, setEditedSession, setSelectedItems] =
    dispatches;
  const [isSelected] = functions;

  const userPreferences = useContext(UserPreferenceContext);

  return {
    setEditedLink,
    setEditedSession,
    setLinkForNotes,
    setSelectedItems,
    isSelected,
    userPreferences,
  };
};
