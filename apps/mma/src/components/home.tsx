/**
 * @fileoverview The index: upcoming cards (previews without a recap yet),
 * then every recapped card by year, newest first, beside the best-rated.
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
import {RatingIcon} from './rating_bar';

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
                {card.rating?.toFixed(1)}{' '}
                <RatingIcon rating={card.rating ?? 0} />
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

/** The cards with a preview and no recap yet, soonest first. */
export function upcoming(cards: readonly Card[]): Card[] {
  return cards
    .filter(card => hasPage('preview', card.id) && !hasPage('recap', card.id))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/** Recapped cards grouped by year, newest first. */
export function recapsByYear(
  cards: readonly Card[],
): Array<[year: string, cards: Card[]]> {
  const years = new Map<string, Card[]>();
  for (const card of cardsWithPage(cards, 'recap')) {
    const year = card.date.slice(0, 4);
    years.set(year, [...(years.get(year) ?? []), card]);
  }
  return [...years];
}

function Upcoming() {
  const cards = upcoming(CARDS);
  if (cards.length === 0) return null;
  return (
    <section className="shelf" aria-labelledby="upcoming">
      <h2 id="upcoming">Upcoming cards</h2>
      <div className="tile-grid">
        {cards.map(card => (
          <EventTile key={card.id} card={card} />
        ))}
      </div>
    </section>
  );
}

function Recaps() {
  return (
    <section className="shelf" aria-labelledby="recaps">
      <h2 id="recaps">Card recaps</h2>
      {recapsByYear(CARDS).map(([year, cards]) => (
        <section key={year} className="year" aria-labelledby={`year-${year}`}>
          <h3 id={`year-${year}`}>{year}</h3>
          <div className="tile-grid">
            {cards.map(card => (
              <EventTile key={card.id} card={card} />
            ))}
          </div>
        </section>
      ))}
    </section>
  );
}

/** The index page. */
export function Home() {
  return (
    <div className="home">
      <div className="home-main">
        <h1 className="visually-hidden">hardcore.MMA</h1>
        <Upcoming />
        <Recaps />
      </div>
      <TopRated />
    </div>
  );
}
