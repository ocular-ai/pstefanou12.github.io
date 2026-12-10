/**
 * @fileoverview Tests for the typewriter hook.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {act, renderHook} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';

import {useTypewriter} from './use_typewriter';

const LINES = ['Hi', 'there'];

describe('useTypewriter', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal('matchMedia', () => ({matches: false}));
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('types a character per step, pausing between lines', () => {
    const {result} = renderHook(() => useTypewriter(LINES, 10, 100));
    expect(result.current.lines).toEqual([]);
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(result.current.lines).toEqual(['H']);
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(result.current.lines).toEqual(['Hi']);
    // The next line waits for the pause.
    act(() => {
      vi.advanceTimersByTime(10);
    });
    expect(result.current.lines).toEqual(['Hi']);
    // Each character's timer starts once the last has rendered.
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current.lines).toEqual(['Hi', 't']);
    for (let i = 0; i < 4; i++) {
      act(() => {
        vi.advanceTimersByTime(10);
      });
    }
    expect(result.current).toEqual({lines: ['Hi', 'there'], done: true});
  });

  it('shows every line at once to visitors who prefer reduced motion', () => {
    vi.stubGlobal('matchMedia', () => ({matches: true}));
    const {result} = renderHook(() => useTypewriter(LINES));
    expect(result.current).toEqual({lines: ['Hi', 'there'], done: true});
  });
});
