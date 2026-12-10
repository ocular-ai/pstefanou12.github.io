/**
 * @fileoverview Checks that every palette, in both modes, keeps its text
 * readable: WCAG AA contrast (4.5:1) against the backgrounds it sits on.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 * @vitest-environment node
 */

import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

import {describe, expect, it} from 'vitest';

import {PALETTES, THEMES} from './theme_storage';

const TOKENS = readFileSync(
  fileURLToPath(
    new URL('../../../ocular-styles/src/tokens.css', import.meta.url),
  ),
  'utf8',
);

/** Text tokens, each with the backgrounds it is drawn on. */
const PAIRS: Readonly<Record<string, readonly string[]>> = {
  '--fg': ['--bg', '--bg-soft', '--bg-raised', '--bg-code'],
  '--fg-soft': ['--bg', '--bg-soft'],
  '--fg-muted': ['--bg'],
  '--link': ['--bg', '--bg-soft'],
  '--accent': ['--bg'],
  '--heading': ['--bg'],
};

/** Returns the colour tokens of the block whose selector names a theme. */
function block(palette: string, theme: string): Map<string, string> {
  const selector = `:root[data-palette="${palette}"][data-theme="${theme}"]`;
  const start = TOKENS.indexOf(selector);
  if (start === -1) throw new Error(`no block for ${selector}`);
  const body = TOKENS.slice(
    TOKENS.indexOf('{', start) + 1,
    TOKENS.indexOf('}', start),
  );
  return new Map(
    [...body.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6});/gi)].map(match => [
      match[1],
      match[2],
    ]),
  );
}

function luminance(hex: string): number {
  const channels = [1, 3, 5].map(i => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

/** Returns the WCAG contrast ratio of two colours. */
function contrast(a: string, b: string): number {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

describe('tokens', () => {
  for (const palette of PALETTES) {
    for (const theme of THEMES) {
      it(`keeps ${palette} ${theme} text at AA contrast`, () => {
        const tokens = block(palette, theme);
        const failing = Object.entries(PAIRS).flatMap(([text, grounds]) =>
          grounds
            .map(ground => {
              const fg = tokens.get(text);
              const bg = tokens.get(ground);
              if (!fg || !bg) return `${text} on ${ground}: missing`;
              const ratio = contrast(fg, bg);
              return ratio < 4.5
                ? `${text} on ${ground}: ${ratio.toFixed(2)}`
                : undefined;
            })
            .filter((failure): failure is string => failure !== undefined),
        );
        expect(failing).toEqual([]);
      });
    }
  }
});
