import axios, { AxiosResponse } from "axios";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { QueryKey, useQuery } from "react-query";
import { ApiQueryState, Filter } from "./types";
import { useAuth } from "./useAuth";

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

type OptionsAndPayload = {
  options?: any;
  payload?: any;
};

export const useApiQuery = <Type>(
  cacheKey: QueryKey,
  urlPath: string,
  misc?: OptionsAndPayload
) => {
  const url = process.env.NEXT_PUBLIC_SUMMON_API_BASE;

  const { user } = useAuth();
  const { isLoading, error, data, refetch, remove } = useQuery(
    cacheKey,
    async () => {
      let response: AxiosResponse<Type>;
      if (misc && misc.payload) {
        response = await axios.post(`${url}${urlPath}`, misc.payload, {
          headers: { idToken: await user.getIdToken(true) },
        });
      } else {
        response = await axios.get(`${url}${urlPath}`, {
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
