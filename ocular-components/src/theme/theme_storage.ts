/**
 * @fileoverview The site's themes, a palette in a light or dark mode, and
 * where a visitor's choice is stored; no React, so the build's theme boot
 * script can share them.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** The modes every palette comes in. */
export const THEMES = ['dark', 'light'] as const;

/** One of THEMES: a light or dark mode, on <html data-theme>. */
export type Theme = (typeof THEMES)[number];

/**
 * The palettes: Beige (stone and ivy, from the delphi.ai logo) and Dracula
 * (Dracula dark, Alucard light). Each has a light and a dark mode.
 */
export const PALETTES = ['beige', 'dracula'] as const;

/** One of PALETTES, on <html data-palette>. */
export type Palette = (typeof PALETTES)[number];

/** What each palette is called in the navbar. */
export const PALETTE_LABELS: Readonly<Record<Palette, string>> = {
  beige: 'Beige',
  dracula: 'Dracula',
};

/** The localStorage key of the mode, which every app on the site shares. */
export const THEME_STORAGE_KEY = 'pat-theme';

/** The localStorage key of the palette, which every app on the site shares. */
export const PALETTE_STORAGE_KEY = 'pat-palette';

/** The palette a first visit gets. */
export const DEFAULT_PALETTE: Palette = 'beige';

/** The media query of a visitor whose system prefers a light mode. */
export const PREFERS_LIGHT = '(prefers-color-scheme: light)';

/** Whether a stored value names a mode. */
export function isTheme(value: unknown): value is Theme {
  return THEMES.some(theme => theme === value);
}

/** Whether a stored value names a palette. */
export function isPalette(value: unknown): value is Palette {
  return PALETTES.some(palette => palette === value);
}

/** The mode a first visit gets: the system's preference. */
export function defaultTheme(): Theme {
  try {
    return window.matchMedia(PREFERS_LIGHT).matches ? 'light' : 'dark';
  } catch {
    // No matchMedia (an old browser, or a test environment).
    return 'dark';
  }
}

/**
 * A classic script that applies the stored palette and mode to <html>, or
 * the defaults when none is stored. Apps inline it in <head>, so a visitor
 * never sees a flash of another theme before React mounts.
 */
export function themeBootScript(): string {
  const themes = JSON.stringify(THEMES);
  const palettes = JSON.stringify(PALETTES);
  return (
    'try{var d=document.documentElement,s=localStorage,' +
    `t=s.getItem(${JSON.stringify(THEME_STORAGE_KEY)}),` +
    `p=s.getItem(${JSON.stringify(PALETTE_STORAGE_KEY)});` +
    `if(${themes}.indexOf(t)<0)t=window.matchMedia&&` +
    `matchMedia(${JSON.stringify(PREFERS_LIGHT)}).matches?"light":"dark";` +
    `if(${palettes}.indexOf(p)<0)p=${JSON.stringify(DEFAULT_PALETTE)};` +
    'd.dataset.theme=t;d.dataset.palette=p}catch(e){}'
  );
}
