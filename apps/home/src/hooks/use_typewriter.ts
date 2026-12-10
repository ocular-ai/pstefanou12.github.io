/**
 * @fileoverview Types lines out one character at a time, as the homepage's
 * greeting does; shows them whole to visitors who prefer reduced motion.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useState} from 'react';

/** The default time between two typed characters. */
export const TYPE_MS = 90;
/** The default pause after a line, before the next starts. */
export const LINE_PAUSE_MS = 900;

/** What has been typed so far. */
export interface TypewriterState {
  /** The lines typed so far, the last possibly in part. */
  readonly lines: readonly string[];
  readonly done: boolean;
}

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    // No matchMedia (a test environment): animate.
    return false;
  }
}

/** Returns `lines` as typed so far, advancing on a timer. */
export function useTypewriter(
  lines: readonly string[],
  typeMs = TYPE_MS,
  linePauseMs = LINE_PAUSE_MS,
): TypewriterState {
  // Characters typed so far, across every line.
  const total = lines.reduce((sum, line) => sum + line.length, 0);
  const [typed, setTyped] = useState(() =>
    prefersReducedMotion() ? total : 0,
  );

  useEffect(() => {
    if (typed >= total) return;
    // Pause at the start of every line but the first.
    let offset = 0;
    let pause = 0;
    for (const line of lines) {
      if (typed === offset && offset > 0) pause = linePauseMs;
      offset += line.length;
    }
    const timer = setTimeout(() => {
      setTyped(count => count + 1);
    }, typeMs + pause);
    return () => {
      clearTimeout(timer);
    };
  }, [typed, total, lines, typeMs, linePauseMs]);

  const shown: string[] = [];
  let left = typed;
  for (const line of lines) {
    if (left <= 0) break;
    shown.push(line.slice(0, left));
    left -= line.length;
  }
  return {lines: shown, done: typed >= total};
}
