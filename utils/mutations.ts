import axios from "axios";
import { getAuth } from "firebase/auth";
import { userAgent } from "next/server";
import { useReducer } from "react";
import { QueryClient, useMutation } from "react-query";
import { LINK } from "./constants";
import { useAuth } from "./useAuth";

const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

export const useInboxMutation = (queryClient, itemId, itemType) => {
  const { user } = useAuth();
  const addToInbox = useMutation({
    mutationFn: async () => {
      axios.post(
        `${url}/inbox`,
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
      axios.delete(`${url}/inbox/${itemId}`, {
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

export const usePinMutation = (queryClient, itemId, itemType) => {
  const { user } = useAuth();

  const pinItem = useMutation({
    mutationFn: async () => {
      axios.post(
        `${url}/pins`,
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
      axios.delete(`${url}/pins?itemId=${itemId}&itemType=${itemType}`, {
        headers: { idToken: await user.getIdToken(true) },
      });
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
      axios.post(
        `${url}/user/preferences`,
        { [preference.name]: preference.value },
        { headers: { idToken: await user.getIdToken(true) } }
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: "userPreferences" });
    },
  });

  return { updateUserPreference };
};
