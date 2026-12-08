/**
 * @fileoverview Tests for scoring picks and the betting tables.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {describe, expect, it} from 'vitest';

import {
  bettingResults,
  formatAmerican,
  isPickCorrect,
  pickScore,
  profitPerDollar,
  projectedReturns,
  ratingBand,
} from './betting';
import {TEST_CARD} from './test_cards';

describe('odds', () => {
  it('turns American odds into profit per dollar', () => {
    expect(profitPerDollar(150)).toBe(1.5);
    expect(profitPerDollar(-200)).toBe(0.5);
    expect(formatAmerican(150)).toBe('+150');
    expect(formatAmerican(-200)).toBe('-200');
  });
});

describe('isPickCorrect', () => {
  const pick = {winner: 'Ann Alpha', method: 'KO/TKO'};
  it('matches the winner, ignoring case and spaces', () => {
    expect(isPickCorrect(pick, {winner: ' ann alpha ', method: 'KO'})).toBe(
      true,
    );
    expect(isPickCorrect(pick, {winner: 'Bea Beta', method: 'KO'})).toBe(false);
  });

  it('counts draws, no contests and unfought fights as misses', () => {
    expect(isPickCorrect(pick, {winner: 'draw', method: 'Draw'})).toBe(false);
    expect(isPickCorrect(pick, {winner: 'no contest', method: 'NC'})).toBe(
      false,
    );
    expect(isPickCorrect(pick, null)).toBe(false);
  });
});

describe('pickScore', () => {
  it('scores the picks of fights that happened', () => {
    expect(pickScore(TEST_CARD)).toEqual({correct: 1, total: 3});
  });
});

describe('bettingResults', () => {
  it('settles $1 on each pick with odds and a result', () => {
    const {bets, pnl, returnPct} = bettingResults(TEST_CARD);
    expect(bets.map(bet => [bet.bout, bet.result, bet.pnl])).toEqual([
      ['Ann Alpha vs. Bea Beta', 'Ann Alpha wins', 1.5],
      ['Cy Gamma vs. Di Delta', 'Di Delta wins', -1],
      ['Ed Epsilon vs. Flo Zeta', 'Draw', -1],
    ]);
    expect(pnl).toBeCloseTo(-0.5);
    expect(returnPct).toBeCloseTo((-0.5 / 3) * 100);
  });
});

describe('projectedReturns', () => {
  it('projects $1 on each pick with odds', () => {
    const {bets, ev, profit} = projectedReturns(TEST_CARD);
    expect(bets).toHaveLength(3);
    expect(ev).toBeCloseTo(0.45);
    expect(profit).toBeCloseTo(1.5 + 0.5 + 1);
  });
});

describe('ratingBand', () => {
  it('bands ratings at 8, 7, 5 and 3', () => {
    expect([8, 7.9, 7, 5, 3, 2.9].map(ratingBand)).toEqual([
      'excellent',
      'good',
      'good',
      'average',
      'below-average',
      'poor',
    ]);
  });
});
