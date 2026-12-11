/**
 * @fileoverview The index: every recap and preview, newest first, and the
 * best-rated cards.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Link} from 'react-router-dom';

import {eventPath, hasPage} from '../content/registry';
import type {EventKind} from '../content/registry';
import {ratingBand} from '../data/betting';
import {CARDS, displayTitle} from '../data/cards';
import type {Card} from '../data/cards';
import {EventTile} from './event_tile';

/** How many cards the top-rated table ranks. */
export const TOP_RATED_COUNT = 10;

/** The cards with a page of this kind, newest first. */
export function cardsWithPage(cards: readonly Card[], kind: EventKind): Card[] {
  return cards
    .filter(card => hasPage(kind, card.id))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** The rated cards that have a recap, best first. */
export function topRated(cards: readonly Card[], count: number): Card[] {
  return cards
    .filter(card => card.rating !== null && hasPage('recap', card.id))
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, count);
}

function TopRated() {
  return (
    <aside className="top-rated" aria-labelledby="top-rated">
      <h2 id="top-rated">Top rated cards</h2>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>Score</th>
            <th>Event</th>
          </tr>
        </thead>
        <tbody>
          {topRated(CARDS, TOP_RATED_COUNT).map((card, i) => (
            <tr key={card.id}>
              <td className="num">{i + 1}</td>
              <td className={`num rating-${ratingBand(card.rating ?? 0)}`}>
                {card.rating?.toFixed(1)}
              </td>
              <td>
                <Link to={eventPath('recap', card.id)}>
                  {displayTitle(card)}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
}

function Shelf({kind, title}: {kind: EventKind; title: string}) {
  return (
    <section className="shelf" aria-labelledby={`${kind}s`}>
      <h2 id={`${kind}s`}>{title}</h2>
      <div className="shelf-row">
        {cardsWithPage(CARDS, kind).map(card => (
          <EventTile key={card.id} card={card} kind={kind} />
        ))}
      </div>
    </section>
  );
}

/** The index page. */
export function Home() {
  return (
    <div className="home">
      <div className="home-main">
        <h1 className="visually-hidden">hardcore.MMA</h1>
        <Shelf kind="recap" title="UFC card recaps" />
        <Shelf kind="preview" title="UFC card previews" />
      </div>
      <TopRated />
    </div>
  );
}
