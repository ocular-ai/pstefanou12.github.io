/**
 * @fileoverview Scrolls to the section a route's hash names, waiting for it to
 * render, or to the top of a newly opened page.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useRef} from 'react';
import {useLocation} from 'react-router-dom';

/** How long to wait for a lazily loaded section, unless told otherwise. */
export const SECTION_WAIT_MS = 5000;

/**
 * On every route change: if the route has a hash (`/slug#section`), scrolls
 * that element into view once it exists under `containerId`; otherwise, on a
 * new page, scrolls to the top. Within a page the scroll is smooth. It gives
 * up on a section that has not appeared after `waitMs`.
 */
export function useScrollToSection(
  containerId: string,
  waitMs: number = SECTION_WAIT_MS,
): void {
  const {pathname, hash} = useLocation();
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    const samePage = previousPathname.current === pathname;
    previousPathname.current = pathname;
    const id = decodeURIComponent(hash.replace(/^#/, ''));
    if (!samePage) window.scrollTo(0, 0);
    if (!id) return;

    const behavior: ScrollBehavior = samePage ? 'smooth' : 'auto';
    function scrollIfPresent(): boolean {
      const target = document.getElementById(id);
      target?.scrollIntoView({behavior});
      return target !== null;
    }
    if (scrollIfPresent()) return;

    // Pages load their content lazily: watch for the section to appear.
    const observer = new MutationObserver(() => {
      if (scrollIfPresent()) stop();
    });
    const timer = window.setTimeout(stop, waitMs);
    function stop() {
      observer.disconnect();
      window.clearTimeout(timer);
    }
    observer.observe(document.getElementById(containerId) ?? document.body, {
      childList: true,
      subtree: true,
    });
    return stop;
  }, [containerId, pathname, hash, waitMs]);
}
