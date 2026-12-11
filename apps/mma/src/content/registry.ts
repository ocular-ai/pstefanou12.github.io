/**
 * @fileoverview The event pages: one MDX file per card and kind, named by the
 * card's id. Which files exist decides which pages a card has.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {MdxLoader, MdxModule} from 'ocular-components';

/** The two pages an event can have. */
export type EventKind = 'recap' | 'preview';

/** Every kind, in the order the index lists them. */
export const EVENT_KINDS: readonly EventKind[] = ['recap', 'preview'];

/** How each kind reads in titles and labels. */
export const KIND_LABELS: Readonly<Record<EventKind, string>> = {
  recap: 'Recap',
  preview: 'Preview',
};

function byId(
  modules: Record<string, MdxLoader>,
): Readonly<Record<string, MdxLoader>> {
  return Object.fromEntries(
    Object.entries(modules).map(([path, load]) => [
      path.replace(/^.*\//, '').replace(/\.mdx$/, ''),
      load,
    ]),
  );
}

/** Loaders for content/<kind>s/<card id>.mdx, by kind and card id. */
export const PAGES: Readonly<
  Record<EventKind, Readonly<Record<string, MdxLoader>>>
> = {
  recap: byId(import.meta.glob<MdxModule>('./recaps/*.mdx')),
  preview: byId(import.meta.glob<MdxModule>('./previews/*.mdx')),
};

/** Whether the card has a page of this kind. */
export function hasPage(kind: EventKind, id: string): boolean {
  return id in PAGES[kind];
}

/** The route of a card's page, e.g. "/recaps/ufc-330". */
export function eventPath(kind: EventKind, id: string): string {
  return `/${kind}s/${id}`;
}
