/**
 * @fileoverview The themes and where a visitor's choice is stored; no React,
 * so the build's theme boot script can share them.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** The themes: Dracula (dark) and Alucard (light). */
export const THEMES = ['dark', 'light'] as const;

/** One of THEMES. */
export type Theme = (typeof THEMES)[number];

/** The localStorage key every app on the site shares. */
export const THEME_STORAGE_KEY = 'pat-theme';

/** The theme a first visit gets: the site's Dracula palette. */
export const DEFAULT_THEME: Theme = 'dark';

/** Whether a stored value names a theme. */
export function isTheme(value: unknown): value is Theme {
  return THEMES.some(theme => theme === value);
}

/**
 * A classic script that applies the stored theme to <html data-theme>. Apps
 * inline it in <head>, so a light-theme visitor never sees a dark flash
 * before React mounts.
 */
export function themeBootScript(): string {
  const key = JSON.stringify(THEME_STORAGE_KEY);
  const themes = JSON.stringify(THEMES);
  return (
    `try{var t=localStorage.getItem(${key});` +
    `if(${themes}.indexOf(t)>=0)document.documentElement.dataset.theme=t}` +
    'catch(e){}'
  );
}
