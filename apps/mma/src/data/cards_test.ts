/**
 * @fileoverview Tests for parsing cards.json and the card lookups.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {describe, expect, it} from 'vitest';

import {
  CARDS,
  cardById,
  displayTitle,
  fightersOf,
  parseCards,
  posterUrl,
} from './cards';
import {TEST_CARD} from './test_cards';

describe('parseCards', () => {
  it('accepts the committed cards.json', () => {
    expect(CARDS.length).toBeGreaterThan(30);
    expect(new Set(CARDS.map(card => card.id)).size).toBe(CARDS.length);
  });

  it('accepts a card with every kind of fight', () => {
    expect(parseCards({cards: [TEST_CARD]})).toEqual([TEST_CARD]);
  });

  it('names the card and field that do not match', () => {
    expect(() => parseCards({cards: [{...TEST_CARD, rating: '7'}]})).toThrow(
      'card ufc-999 has a rating',
    );
    expect(() =>
      parseCards({
        cards: [
          {...TEST_CARD, fights: {'A vs. B': {prediction: {winner: 'A'}}}},
        ],
      }),
    ).toThrow('card ufc-999 has fight "A vs. B" that has a bad prediction');
    expect(() => parseCards({})).toThrow('no "cards" array');
  });
});

describe('card lookups', () => {
  it('finds cards by id', () => {
    expect(cardById('ufc-330')?.title).toBe('UFC 330');
    expect(cardById('ufc-0')).toBeUndefined();
  });

  it('names, pictures and splits as the pages show them', () => {
    expect(displayTitle(TEST_CARD)).toBe('UFC 999: Alpha vs. Beta');
    expect(displayTitle({...TEST_CARD, subtitle: undefined})).toBe('UFC 999');
    // Relative, so it resolves under whatever path Pages serves the app at.
    expect(posterUrl(TEST_CARD)).toBe('img/ufc_999_poster.jpg');
    expect(fightersOf('Ann Alpha vs. Bea Beta')).toEqual([
      'Ann Alpha',
      'Bea Beta',
    ]);
  });
});
