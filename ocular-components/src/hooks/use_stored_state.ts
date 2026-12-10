/**
 * @fileoverview State remembered per browser in localStorage, falling back to
 * a default when nothing valid is stored or storage is blocked.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useCallback, useState} from 'react';

function readStored<T extends string>(
  key: string,
  guard: (value: unknown) => value is T,
  fallback: () => T,
): T {
  try {
    const stored = localStorage.getItem(key);
    return guard(stored) ? stored : fallback();
  } catch {
    // Storage is blocked (private mode): start from the default.
    return fallback();
  }
}

/**
 * Returns a value stored under `key` and a setter that stores it. A stored
 * value `guard` rejects counts as none, so `fallback` supplies the value.
 */
export function useStoredState<T extends string>(
  key: string,
  guard: (value: unknown) => value is T,
  fallback: () => T,
): [T, (next: T) => void] {
  const [value, setValue] = useState<T>(() => readStored(key, guard, fallback));
  const set = useCallback(
    (next: T) => {
      try {
        localStorage.setItem(key, next);
      } catch {
        // Storage is blocked (private mode): the choice lasts for this visit.
      }
      setValue(next);
    },
    [key],
  );
  return [value, set];
}
