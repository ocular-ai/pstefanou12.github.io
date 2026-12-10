/**
 * @fileoverview Tests for the stored theme and its boot script.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {
  PALETTE_STORAGE_KEY,
  THEME_STORAGE_KEY,
  isPalette,
  isTheme,
  themeBootScript,
} from './theme_storage';

// Runs the boot script the way a <script> in <head> would.
function runBootScript() {
  new Function(themeBootScript())();
}

describe('themeBootScript', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.palette;
    vi.stubGlobal('matchMedia', () => ({matches: false}));
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('applies a stored palette and mode', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    localStorage.setItem(PALETTE_STORAGE_KEY, 'dracula');
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.palette).toBe('dracula');
  });

  it('defaults to beige in the system mode when nothing valid is stored', () => {
    localStorage.setItem(PALETTE_STORAGE_KEY, 'neon');
    runBootScript();
    expect(document.documentElement.dataset.palette).toBe('beige');
    expect(document.documentElement.dataset.theme).toBe('dark');
    vi.stubGlobal('matchMedia', () => ({matches: true}));
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});

describe('isTheme and isPalette', () => {
  it('accept only the site modes and palettes', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('neon')).toBe(false);
    expect(isPalette('beige')).toBe(true);
    expect(isPalette('dracula')).toBe(true);
    expect(isPalette(null)).toBe(false);
  });
});
