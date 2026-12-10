/**
 * @fileoverview Types lines one at a time, each replacing the last, as the
 * homepage's greeting does; shows the last line whole to visitors who
 * prefer reduced motion.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useState} from 'react';

/** The default time between two typed characters. */
export const TYPE_MS = 110;
/** The default pause on a finished line before the next replaces it. */
export const LINE_PAUSE_MS = 1400;

/** What is on screen. */
export interface TypewriterState {
  /** The current line, typed so far. */
  readonly text: string;
  /** Which line is being typed. */
  readonly line: number;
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

interface Position {
  readonly line: number;
  readonly chars: number;
}

/**
 * Returns the line being typed. Each line is typed a character at a time,
 * holds for `linePauseMs`, then gives way to the next; the last stays.
 */
export function useTypewriter(
  lines: readonly string[],
  typeMs = TYPE_MS,
  linePauseMs = LINE_PAUSE_MS,
): TypewriterState {
  const last = lines.length - 1;
  const [position, setPosition] = useState<Position>(() =>
    prefersReducedMotion()
      ? {line: last, chars: lines[last].length}
      : {line: 0, chars: 0},
  );
  const {line, chars} = position;
  const done = line === last && chars === lines[last].length;

  useEffect(() => {
    if (done) return;
    const typing = chars < lines[line].length;
    const timer = setTimeout(
      () => {
        setPosition(
          typing ? {line, chars: chars + 1} : {line: line + 1, chars: 0},
        );
      },
      typing ? typeMs : linePauseMs,
    );
    return () => {
      clearTimeout(timer);
    };
  }, [line, chars, done, lines, typeMs, linePauseMs]);

  return {text: lines[line].slice(0, chars), line, done};
}
