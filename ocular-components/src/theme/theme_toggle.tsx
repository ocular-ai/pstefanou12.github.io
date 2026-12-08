/**
 * @fileoverview The navbar button that flips between the dark and light themes.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MoonIcon, SunIcon} from '../site/icons';
import {useTheme} from './use_theme';

/** Switches theme; shows the icon of the theme it switches to. */
export function ThemeToggle() {
  const {theme, toggle} = useTheme();
  return (
    <button
      className="icon-button"
      aria-label={
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      }
      onClick={toggle}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
