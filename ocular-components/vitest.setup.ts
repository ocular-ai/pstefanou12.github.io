/**
 * @fileoverview Adds Testing Library's DOM matchers, stands in for the
 * browser APIs jsdom lacks, and cleans up after each test.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import '@testing-library/jest-dom/vitest';

import {cleanup} from '@testing-library/react';
import {afterEach} from 'vitest';

// jsdom has no IntersectionObserver; "On this page" only needs one to exist.
class NoopIntersectionObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}
// Node-environment tests have no window at all.
if (typeof window !== 'undefined' && !('IntersectionObserver' in window)) {
  Object.defineProperty(window, 'IntersectionObserver', {
    value: NoopIntersectionObserver,
  });
}

afterEach(() => {
  cleanup();
});
