/**
 * @fileoverview Tests for the typewriter hook.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {act, renderHook} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {useTypewriter} from './use_typewriter';

const LINES = ['Hi', 'yo'];

// Advances one timer at a time: each starts once the last has rendered.
function step(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

describe('useTypewriter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({matches: false}));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('types each line, holds it, then replaces it with the next', () => {
    const {result} = renderHook(() => useTypewriter(LINES, 10, 100));
    expect(result.current.text).toBe('');
    step(10);
    expect(result.current.text).toBe('H');
    step(10);
    expect(result.current.text).toBe('Hi');
    // The first line holds for the pause.
    step(90);
    expect(result.current).toEqual({text: 'Hi', line: 0, done: false});
    step(10);
    expect(result.current).toEqual({text: '', line: 1, done: false});
    step(10);
    step(10);
    expect(result.current).toEqual({text: 'yo', line: 1, done: true});
  });

  it('shows the last line at once to visitors who prefer reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({matches: true}));
    const {result} = renderHook(() => useTypewriter(LINES));
    expect(result.current).toEqual({text: 'yo', line: 1, done: true});
  });
});
