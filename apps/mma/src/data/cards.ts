/**
 * @fileoverview The UFC cards: their types, the check cards.json passes where
 * it enters the app, and lookups. The scrapers write cards.json; this file
 * only reads it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import CARDS_JSON from './cards.json';

/** A pick: who wins, and how. */
export interface Prediction {
  readonly winner: string;
  readonly method: string;
}

/** How a fight ended. `winner` is a fighter, "draw" or "no contest". */
export interface FightResult {
  readonly winner: string;
  readonly method: string;
  readonly time?: string;
}

/** The book with the best price on the pick. */
export interface BookPrice {
  readonly platform: string;
  /** American odds, e.g. -150 or +130. */
  readonly odds: number;
}

/** The best price on the pick, and its expected value per $1. */
export interface BestOdds {
  /** The pick's win probability, from the books' consensus. */
  readonly groundTruthProb: number;
  readonly bestOdds: BookPrice;
  readonly bestEv: number;
}

/** One fight on a card, keyed by "Fighter A vs. Fighter B". */
export interface Fight {
  readonly prediction?: Prediction;
  readonly result?: FightResult | null;
  /** American odds by book, then by fighter; null where a book had none. */
  readonly odds?: Readonly<
    Record<string, Readonly<Record<string, number | null>>>
  >;
  readonly bestOdds?: BestOdds | null;
}

/** One UFC event. */
export interface Card {
  /** The URL slug, e.g. "ufc-330"; also names its MDX pages. */
  readonly id: string;
  readonly title: string;
  readonly subtitle?: string;
  /** ISO date, e.g. "2026-08-22". */
  readonly date: string;
  /** Out of 10, given after the event; null before it. */
  readonly rating: number | null;
  /** The poster's file name in public/img/. */
  readonly poster: string;
  readonly location?: string;
  readonly eventTime?: string;
  /** Picks, results and odds; older cards have none. */
  readonly fights?: Readonly<Record<string, Fight>>;
}

type Json = Readonly<Record<string, unknown>>;

function isObject(value: unknown): value is Json {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isOptional<T>(
  value: unknown,
  guard: (v: unknown) => v is T,
): value is T | undefined {
  return value === undefined || guard(value);
}

function isPrediction(value: unknown): value is Prediction {
  return isObject(value) && isString(value.winner) && isString(value.method);
}

function isFightResult(value: unknown): value is FightResult {
  return (
    isObject(value) &&
    isString(value.winner) &&
    isString(value.method) &&
    isOptional(value.time, isString)
  );
}

function isOdds(value: unknown): boolean {
  return (
    isObject(value) &&
    Object.values(value).every(
      book =>
        isObject(book) &&
        Object.values(book).every(price => price === null || isNumber(price)),
    )
  );
}

function isBestOdds(value: unknown): value is BestOdds {
  return (
    isObject(value) &&
    isNumber(value.groundTruthProb) &&
    isNumber(value.bestEv) &&
    isObject(value.bestOdds) &&
    isString(value.bestOdds.platform) &&
    isNumber(value.bestOdds.odds)
  );
}

function fightProblem(fight: unknown): string | null {
  if (!isObject(fight)) return 'is not an object';
  if (!isOptional(fight.prediction, isPrediction))
    return 'has a bad prediction';
  if (!(fight.result === null || isOptional(fight.result, isFightResult))) {
    return 'has a bad result';
  }
  if (fight.odds !== undefined && !isOdds(fight.odds)) return 'has bad odds';
  if (!(fight.bestOdds === null || isOptional(fight.bestOdds, isBestOdds))) {
    return 'has bad bestOdds';
  }
  return null;
}

function cardProblem(card: unknown): string | null {
  if (!isObject(card)) return 'is not an object';
  for (const key of ['id', 'title', 'date', 'poster'] as const) {
    if (!isString(card[key])) return `has no string ${key}`;
  }
  for (const key of ['subtitle', 'location', 'eventTime'] as const) {
    if (!isOptional(card[key], isString)) return `has a non-string ${key}`;
  }
  if (!(card.rating === null || isNumber(card.rating))) {
    return 'has a rating that is neither a number nor null';
  }
  if (card.fights === undefined) return null;
  if (!isObject(card.fights)) return 'has fights that are not an object';
  for (const [bout, fight] of Object.entries(card.fights)) {
    const problem = fightProblem(fight);
    if (problem) return `has fight "${bout}" that ${problem}`;
  }
  return null;
}

/**
 * Returns the cards in `data`, which must look like cards.json; throws
 * naming the first card that does not match the Card type.
 */
export function parseCards(data: unknown): readonly Card[] {
  if (!isObject(data) || !Array.isArray(data.cards)) {
    throw new Error('cards.json has no "cards" array.');
  }
  const cards: unknown[] = data.cards;
  cards.forEach((card, i) => {
    const problem = cardProblem(card);
    if (problem) {
      const id = isObject(card) && isString(card.id) ? card.id : `#${i}`;
      throw new Error(`cards.json: card ${id} ${problem}.`);
    }
  });
  // Every card passed cardProblem, which checks each field of Card.
  return cards as Card[];
}

/** Every card, as cards.json lists them. */
export const CARDS: readonly Card[] = parseCards(CARDS_JSON);

/** Returns the card with this id, if any. */
export function cardById(id: string): Card | undefined {
  return CARDS.find(card => card.id === id);
}

/** The card's name as headings show it: "UFC Fight Night: A vs. B". */
export function displayTitle(card: Card): string {
  return card.subtitle ? `${card.title}: ${card.subtitle}` : card.title;
}

/** Where a card's poster is served, relative to the app's page. */
export function posterUrl(card: Card): string {
  return `img/${card.poster}`;
}

/** The two fighters of a bout key, "A vs. B". */
export function fightersOf(bout: string): readonly [string, string] {
  const [a = '', b = ''] = bout.split(/\s+vs\.?\s+/);
  return [a.trim(), b.trim()];
}
