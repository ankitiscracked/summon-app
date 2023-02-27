import { useMutation } from "react-query";

const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

export const addToInbox = (queryClient, itemId, itemType) =>
  useMutation({
    mutationFn: () => {
      axios.post(`${url}/inbox`, {
        itemId: itemId,
        itemType: itemType,
        unread: true,
      });
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} added to the inbox`);
      queryClient.invalidateQueries({ queryKey: "inbox" });
    },
  });

export const removeFromInbox = (queryClient, itemId, itemType) =>
  useMutation({
    mutationFn: () => {
      axios.delete(`${url}/inbox/${itemId}`);
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} removed from the inbox`);
      queryClient.invalidateQueries({ queryKey: "inbox" });
    },
  });

export const pinMutation = (queryClient, itemId, itemType) =>
  useMutation({
    mutationFn: () => {
      axios.post(`${url}/pins`, {
        itemId: itemId,
        itemType: itemType,
      });
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} has been pinned`);
      queryClient.invalidateQueries({
        queryKey: [`${itemType === LINK ? "links" : "sessions"}`, "homepage"],
      });
    },
  });

export const unpinMutation = (queryClient, itemId, itemType) =>
  useMutation({
    mutationFn: () => {
      axios.delete(`${url}/pins`, {
        itemId: itemId,
        itemType: itemType,
      });
    },
    onSuccess: () => {
      alert(`${itemType === LINK ? "Link" : "Session"} has been unpinned`);
      queryClient.invalidateQueries({
        queryKey: [`${itemType === LINK ? "links" : "sessions"}`, "homepage"],
      });
    },
  });
