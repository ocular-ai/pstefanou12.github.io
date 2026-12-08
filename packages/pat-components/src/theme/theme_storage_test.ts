/**
 * @fileoverview Tests for the stored theme and its boot script.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {beforeEach, describe, expect, it} from 'vitest';

import {THEME_STORAGE_KEY, isTheme, themeBootScript} from './theme_storage';

// Runs the boot script the way a <script> in <head> would.
function runBootScript() {
  new Function(themeBootScript())();
}

describe('themeBootScript', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.dataset.theme = 'dark';
  });

  it('applies a stored theme', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('leaves the page default when nothing valid is stored', () => {
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe('dark');
    localStorage.setItem(THEME_STORAGE_KEY, 'neon');
    runBootScript();
    expect(document.documentElement.dataset.theme).toBe('dark');
  });
});

describe('isTheme', () => {
  it('accepts only the site themes', () => {
    expect(isTheme('light')).toBe(true);
    expect(isTheme('dark')).toBe(true);
    expect(isTheme('neon')).toBe(false);
    expect(isTheme(null)).toBe(false);
  });
});
