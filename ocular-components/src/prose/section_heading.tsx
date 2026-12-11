/**
 * @fileoverview A section heading with a link button that copies the URL of
 * that section, so it can be shared and opened straight at it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useState} from 'react';
import type {ComponentProps} from 'react';
import {useHref, useLocation, useNavigate} from 'react-router-dom';

import {LinkIcon} from '../site/icons';

/** How long the button says "Copied" unless told otherwise. */
export const DEFAULT_COPIED_MS = 1500;

/** The heading levels a section can have. */
export type SectionLevel = 2 | 3 | 4;

/** Props of SectionHeading: a heading's own, plus its level. */
export interface SectionHeadingProps extends ComponentProps<'h2'> {
  level: SectionLevel;
  /** How long the link button says "Copied"; DEFAULT_COPIED_MS if omitted. */
  copiedMs?: number;
}

/**
 * Returns the absolute URL of section `id` on the current route, in whatever
 * form the router keeps routes (`/delphi/#/slug#id` under a HashRouter).
 */
export function useSectionUrl(id: string): string {
  const {pathname} = useLocation();
  const href = useHref({pathname, hash: id});
  return new URL(href, window.location.href).toString();
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // No clipboard (insecure context, or permission denied).
    return false;
  }
}

/** The button: copies the section's URL and puts it in the address bar. */
function SectionLink({id, copiedMs}: {id: string; copiedMs: number}) {
  const url = useSectionUrl(id);
  const navigate = useNavigate();
  const {pathname} = useLocation();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => {
      setCopied(false);
    }, copiedMs);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copied, copiedMs]);

  async function onClick() {
    // The address bar shows the section's URL even when copying fails.
    navigate({pathname, hash: id}, {replace: true});
    setCopied(await copyText(url));
  }

  return (
    <button
      type="button"
      className="section-link"
      data-copied={copied || undefined}
      aria-label={copied ? 'Link copied' : 'Copy link to this section'}
      title={copied ? 'Copied' : 'Copy link to this section'}
      onClick={() => {
        void onClick();
      }}
    >
      <LinkIcon />
    </button>
  );
}

/** An `<h2>`–`<h4>`; with an id, it gets a button copying its link. */
export function SectionHeading({
  level,
  id,
  copiedMs = DEFAULT_COPIED_MS,
  children,
  ...rest
}: SectionHeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag id={id} {...rest}>
      {children}
      {id && <SectionLink id={id} copiedMs={copiedMs} />}
    </Tag>
  );
}

/** Props of a heading of fixed level, as MDX renders one. */
export type FixedHeadingProps = Omit<SectionHeadingProps, 'level'>;

/** `<h2>` with a section link; what MDX renders `##` with. */
export function H2(props: FixedHeadingProps) {
  return <SectionHeading level={2} {...props} />;
}

/** `<h3>` with a section link; what MDX renders `###` with. */
export function H3(props: FixedHeadingProps) {
  return <SectionHeading level={3} {...props} />;
}

/** `<h4>` with a section link; what MDX renders `####` with. */
export function H4(props: FixedHeadingProps) {
  return <SectionHeading level={4} {...props} />;
}
