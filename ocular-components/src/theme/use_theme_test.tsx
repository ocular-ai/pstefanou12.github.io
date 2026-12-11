/**
 * @fileoverview Tests for the theme hook and the navbar's theme buttons.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {ThemeControls} from './theme_toggle';
import {PALETTE_STORAGE_KEY, THEME_STORAGE_KEY} from './theme_storage';

/** Makes the system prefer a light or dark mode. */
function preferLight(light: boolean) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: light && query.includes('light'),
  }));
}

describe('ThemeControls', () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.theme;
    delete document.documentElement.dataset.palette;
    preferLight(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('starts beige in the system mode, and flips the mode, remembering it', async () => {
    const user = userEvent.setup();
    render(<ThemeControls />);
    expect(document.documentElement.dataset.palette).toBe('beige');
    expect(document.documentElement.dataset.theme).toBe('dark');
    await user.click(
      screen.getByRole('button', {name: 'Switch to light theme'}),
    );
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('follows a system that prefers light', () => {
    preferLight(true);
    render(<ThemeControls />);
    expect(document.documentElement.dataset.theme).toBe('light');
  });

  it('switches the palette, keeping the mode', async () => {
    const user = userEvent.setup();
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    render(<ThemeControls />);
    const button = screen.getByRole('button', {name: 'Color palette'});
    await user.click(button);
    expect(screen.getByRole('menuitemradio', {name: 'Beige'})).toHaveAttribute(
      'aria-checked',
      'true',
    );
    await user.click(screen.getByRole('menuitemradio', {name: 'Dracula'}));
    expect(document.documentElement.dataset.palette).toBe('dracula');
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(localStorage.getItem(PALETTE_STORAGE_KEY)).toBe('dracula');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(button).toHaveFocus();
  });

  it('closes the palette menu on Escape and on a click outside', async () => {
    const user = userEvent.setup();
    render(<ThemeControls />);
    await user.click(screen.getByRole('button', {name: 'Color palette'}));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
    await user.click(screen.getByRole('button', {name: 'Color palette'}));
    await user.click(document.body);
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('starts from a stored choice', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    localStorage.setItem(PALETTE_STORAGE_KEY, 'dracula');
    render(<ThemeControls />);
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(document.documentElement.dataset.palette).toBe('dracula');
  });
});
