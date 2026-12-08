/**
 * @fileoverview Tests for scrolling to the section a route names.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {act, render} from '@testing-library/react';
import {afterEach, beforeEach, describe, expect, it, vi} from 'vitest';
import {MemoryRouter} from 'react-router-dom';

import {useScrollToSection} from './use_scroll_to_section';

function Probe({waitMs}: {waitMs?: number}) {
  useScrollToSection('content', waitMs);
  return null;
}

function renderAtRoute(route: string, waitMs?: number) {
  return render(
    <MemoryRouter
      initialEntries={[route]}
      future={{v7_startTransition: true, v7_relativeSplatPath: true}}
    >
      <Probe waitMs={waitMs} />
    </MemoryRouter>,
  );
}

function content(): HTMLElement {
  const element = document.getElementById('content');
  if (!element) throw new Error('beforeEach renders #content.');
  return element;
}

describe('useScrollToSection', () => {
  const scrollIntoView = vi.fn();
  const scrollTo = vi.fn();

  beforeEach(() => {
    // jsdom implements neither; the hook only needs them called.
    Element.prototype.scrollIntoView = scrollIntoView;
    window.scrollTo = scrollTo;
    document.body.innerHTML = '<main id="content"></main>';
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it('scrolls to the top of a page without a section', () => {
    renderAtRoute('/truncated-normal');
    expect(scrollTo).toHaveBeenCalledWith(0, 0);
    expect(scrollIntoView).not.toHaveBeenCalled();
  });

  it('scrolls to a section already rendered', () => {
    content().innerHTML = '<h2 id="fit">Fit</h2>';
    renderAtRoute('/truncated-normal#fit');
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
    expect(scrollIntoView.mock.contexts[0]).toBe(
      document.getElementById('fit'),
    );
  });

  it('waits for a section that renders later', async () => {
    renderAtRoute('/truncated-normal#fit');
    expect(scrollIntoView).not.toHaveBeenCalled();
    await act(async () => {
      const heading = document.createElement('h2');
      heading.id = 'fit';
      content().append(heading);
      // MutationObserver callbacks run as microtasks.
      await Promise.resolve();
    });
    expect(scrollIntoView).toHaveBeenCalledTimes(1);
  });

  it('gives up on a section that has not appeared after waitMs', async () => {
    vi.useFakeTimers();
    try {
      renderAtRoute('/truncated-normal#fit', 100);
      act(() => {
        vi.advanceTimersByTime(100);
      });
      await act(async () => {
        const heading = document.createElement('h2');
        heading.id = 'fit';
        content().append(heading);
        await Promise.resolve();
      });
      expect(scrollIntoView).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
