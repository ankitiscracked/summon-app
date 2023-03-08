import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const useDebounce = (value, delay) => {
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

export const useKeyPress = (targetKey) => {
  [keyPressed, setKeyPressed] = useState < boolean > false;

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
