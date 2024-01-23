import axios from "axios";
import _ from "lodash";
import { ReactElement, useContext, useEffect, useState } from "react";
import { useQueryClient } from "react-query";
import { itemTypeToApiBaseMap } from "./appUtils";
import { SUMMON_API_BASE } from "./constants";
import { CommonActionsContext } from "./renderUtils";
import { ItemType } from "./types/commonTypes";
import { useAuth } from "./useAuth";
import { useRouter } from "next/router";

export const useDeleteCollection = (
  id: string,
  type: ItemType,
  queryKey: string | string[]
) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [open, setOpen] = useState(false);

  const { user } = useAuth();
  const { setSuccessToastMessage, setFailedToastMessage } =
    useContext(CommonActionsContext);
  const qc = useQueryClient();

  async function deleteCollection() {
    setIsSubmitting(true);
    const collection = itemTypeToApiBaseMap[type];
    try {
      await axios.delete(`${SUMMON_API_BASE}/${collection}/${id}`, {
        headers: { idToken: await user.getIdToken() },
      });
      qc.invalidateQueries(queryKey);
      setSuccessToastMessage(`${_.capitalize(type)} has been deleted`);
      setOpen(false);
    } catch (error) {
      setFailedToastMessage(`Failed to delete ${_.capitalize(type)}`);
    } finally {
      setIsSubmitting(false);
    }
  }

  return { isSubmitting, open, setOpen, deleteCollection };
};

export const useRedirectToHome = (splashScreen: ReactElement) => {
  const router = useRouter();
  const { isLoading, user } = useAuth();

  if (isLoading) {
    return splashScreen;
  }

  if (!user) {
    router.push("/");
  }

  return { user };
};
