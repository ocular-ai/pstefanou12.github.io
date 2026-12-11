/**
 * @fileoverview An embedded post from X: the quoted text, which X's widget
 * script upgrades to the full embed when it loads.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useRef} from 'react';
import type {ReactNode} from 'react';

const WIDGETS_SRC = 'https://platform.twitter.com/widgets.js';

interface TwitterWidgets {
  readonly widgets: {readonly load: (element?: HTMLElement) => void};
}

function isTwitterWidgets(value: unknown): value is TwitterWidgets {
  return (
    typeof value === 'object' &&
    value !== null &&
    'widgets' in value &&
    typeof value.widgets === 'object' &&
    value.widgets !== null &&
    'load' in value.widgets &&
    typeof value.widgets.load === 'function'
  );
}

// Adds X's widget script once; it embeds every quote on the page it finds.
function loadWidgets(element: HTMLElement) {
  const twttr: unknown = Reflect.get(window, 'twttr');
  if (isTwitterWidgets(twttr)) {
    twttr.widgets.load(element);
    return;
  }
  if (document.querySelector(`script[src="${WIDGETS_SRC}"]`)) return;
  const script = document.createElement('script');
  script.src = WIDGETS_SRC;
  script.async = true;
  document.body.append(script);
}

/** Props of Tweet. */
export interface TweetProps {
  /** The post's URL. */
  href: string;
  /** Who posted it and when, e.g. "Adam Martin (@MMAdamMartin), Nov 1, 2025". */
  byline: string;
  /** The post's text. */
  children?: ReactNode;
}

/** A quoted post, embedded by X's script where it is allowed to load. */
export function Tweet({href, byline, children}: TweetProps) {
  const ref = useRef<HTMLQuoteElement | null>(null);
  useEffect(() => {
    if (ref.current) loadWidgets(ref.current);
  }, []);
  return (
    <blockquote
      ref={ref}
      className="twitter-tweet tweet"
      data-dnt="true"
      data-align="center"
    >
      {children}
      <p className="tweet-byline">
        — <a href={href}>{byline}</a>
      </p>
    </blockquote>
  );
}
