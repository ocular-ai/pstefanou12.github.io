/**
 * @fileoverview The search index over event pages: each card's recap and
 * preview, found by event name, date or fighter.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {SearchEntry} from 'ocular-components';

import {
  EVENT_KINDS,
  KIND_LABELS,
  eventPath,
  hasPage,
} from '../content/registry';
import type {EventKind} from '../content/registry';
import {displayTitle, fightersOf} from './cards';
import type {Card} from './cards';
import {formatDate} from './format';

/** Returns an entry per page of each card, newest card first. */
export function eventSearchEntries(
  cards: readonly Card[],
  pageExists: (kind: EventKind, id: string) => boolean = hasPage,
): SearchEntry[] {
  const newestFirst = [...cards].sort((a, b) => b.date.localeCompare(a.date));
  return newestFirst.flatMap(card => {
    const fighters = Object.keys(card.fights ?? {}).flatMap(fightersOf);
    const text = [card.title, card.subtitle ?? '', card.id, ...fighters]
      .join(' ')
      .toLowerCase();
    return EVENT_KINDS.filter(kind => pageExists(kind, card.id)).map(kind => ({
      to: eventPath(kind, card.id),
      title: displayTitle(card),
      where: `${KIND_LABELS[kind]} · ${formatDate(card.date)}`,
      text,
    }));
  });
}
