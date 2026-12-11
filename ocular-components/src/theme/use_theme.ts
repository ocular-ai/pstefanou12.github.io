/**
 * @fileoverview The theme, a palette and a light or dark mode, applied to
 * <html data-palette data-theme> and remembered per browser, shared by
 * every app on the site.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useCallback, useEffect} from 'react';

import {useStoredState} from '../hooks/use_stored_state';
import {
  DEFAULT_PALETTE,
  PALETTE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  defaultTheme,
  isPalette,
  isTheme,
} from './theme_storage';
import type {Palette, Theme} from './theme_storage';

/** The theme and ways to change it. */
export interface ThemeState {
  /** The mode: light or dark. */
  readonly theme: Theme;
  readonly palette: Palette;
  /** Flips between light and dark. */
  readonly toggle: () => void;
  readonly setPalette: (palette: Palette) => void;
}

function defaultPalette(): Palette {
  return DEFAULT_PALETTE;
}

/** Returns the current theme, kept on <html> and in storage. */
export function useTheme(): ThemeState {
  const [theme, setTheme] = useStoredState(
    THEME_STORAGE_KEY,
    isTheme,
    defaultTheme,
  );
  const [palette, setPalette] = useStoredState(
    PALETTE_STORAGE_KEY,
    isPalette,
    defaultPalette,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
  }, [palette]);

  const toggle = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  return {theme, palette, toggle, setPalette};
}
