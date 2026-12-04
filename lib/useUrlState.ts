"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

export type UrlValues = Record<string, string[]>;

/**
 * Filter state that lives in the URL. `allowed` lists the params this page reads;
 * unknown values are ignored. A null list accepts free text.
 */
export function readParams(search: URLSearchParams, allowed: Record<string, readonly string[] | null>): UrlValues {
  const values: UrlValues = {};
  for (const [key, options] of Object.entries(allowed)) {
    const raw = search.get(key);
    if (!raw) continue;
    const list = options ? raw.split(",").filter((v) => options.includes(v)) : [raw];
    if (list.length) values[key] = list;
  }
  return values;
}

export function useUrlState(allowed: Record<string, readonly string[] | null>) {
  const pathname = usePathname();
  const search = useSearchParams();
  const values = useMemo(() => readParams(new URLSearchParams(search.toString()), allowed), [search, allowed]);

  const setValues = useCallback(
    (next: UrlValues) => {
      const params = new URLSearchParams(window.location.search);
      for (const key of Object.keys(allowed)) {
        if (next[key]?.length) params.set(key, next[key].join(","));
        else params.delete(key);
      }
      const query = params.toString().replaceAll("%2C", ",");
      window.history.replaceState(null, "", query ? `${pathname}?${query}` : pathname);
    },
    [allowed, pathname],
  );

  return [values, setValues] as const;
}
