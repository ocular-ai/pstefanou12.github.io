/**
 * @fileoverview The light/dark theme, applied to <html data-theme> and
 * remembered per browser, shared by every app on the site.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useCallback, useEffect, useState} from 'react';

import {DEFAULT_THEME, THEME_STORAGE_KEY, isTheme} from './theme_storage';
import type {Theme} from './theme_storage';

/** The theme and a way to flip it. */
export interface ThemeState {
  readonly theme: Theme;
  readonly toggle: () => void;
}

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(stored) ? stored : DEFAULT_THEME;
  } catch {
    // Storage is blocked (private mode): start from the default.
    return DEFAULT_THEME;
  }
}

/** Returns the current theme, kept on <html data-theme> and in storage. */
export function useTheme(): ThemeState {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme(current => {
      const next: Theme = current === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Storage is blocked (private mode): the choice lasts for this visit.
      }
      return next;
    });
  }, []);

  return {theme, toggle};
}
