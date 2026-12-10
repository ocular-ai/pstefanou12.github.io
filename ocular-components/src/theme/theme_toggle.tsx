/**
 * @fileoverview The navbar's theme buttons: one opens a menu of color
 * palettes, the other flips between the palette's light and dark modes.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useRef, useState} from 'react';

import {MoonIcon, PaletteIcon, SunIcon} from '../site/icons';
import {PALETTES, PALETTE_LABELS} from './theme_storage';
import type {Palette} from './theme_storage';
import {useTheme} from './use_theme';

interface PaletteMenuProps {
  palette: Palette;
  onChoose: (palette: Palette) => void;
}

// A button opening a menu of the palettes, the current one checked.
function PaletteMenu({palette, onChoose}: PaletteMenuProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // A click anywhere else closes the menu.
  useEffect(() => {
    if (!open) return;
    function closeOutside(event: MouseEvent) {
      // A mousedown's target is always a Node.
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', closeOutside);
    return () => {
      document.removeEventListener('mousedown', closeOutside);
    };
  }, [open]);

  return (
    <div
      className="palette-picker"
      ref={root}
      onKeyDown={event => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        className="icon-button"
        aria-label="Color palette"
        aria-haspopup="menu"
        aria-expanded={open}
        title={`Palette: ${PALETTE_LABELS[palette]}`}
        onClick={() => {
          setOpen(current => !current);
        }}
      >
        <PaletteIcon />
      </button>
      {open && (
        <div className="palette-menu" role="menu" aria-label="Color palette">
          {PALETTES.map(choice => (
            <button
              key={choice}
              className="palette-option"
              role="menuitemradio"
              aria-checked={choice === palette}
              onClick={() => {
                onChoose(choice);
                setOpen(false);
                button.current?.focus();
              }}
            >
              <span className={`palette-swatch palette-swatch-${choice}`} />
              {PALETTE_LABELS[choice]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * The palette menu and the light/dark button, sharing one theme state. The
 * light/dark button shows the icon of the mode it switches to.
 */
export function ThemeControls() {
  const {theme, palette, toggle, setPalette} = useTheme();
  return (
    <>
      <PaletteMenu palette={palette} onChoose={setPalette} />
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
