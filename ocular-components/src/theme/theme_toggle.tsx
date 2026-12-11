/**
 * @fileoverview The navbar's theme buttons: one cycles the color palette,
 * the other flips between its light and dark modes.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MoonIcon, PaletteIcon, SunIcon} from '../site/icons';
import {PALETTES, PALETTE_LABELS} from './theme_storage';
import {useTheme} from './use_theme';

/**
 * The palette and mode buttons, sharing one theme state. The palette button
 * names the palette it switches to; the mode button shows its mode's icon.
 */
export function ThemeControls() {
  const {theme, palette, toggle, setPalette} = useTheme();
  const next = PALETTES[(PALETTES.indexOf(palette) + 1) % PALETTES.length];
  return (
    <>
      <button
        className="icon-button"
        aria-label={`Switch to the ${PALETTE_LABELS[next]} palette`}
        title={`Palette: ${PALETTE_LABELS[palette]}`}
        onClick={() => {
          setPalette(next);
        }}
      >
        <PaletteIcon />
      </button>
      <button
        className="icon-button"
        aria-label={
          theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
        }
        onClick={toggle}
      >
        {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
      </button>
    </>
  );
}
