/**
 * @fileoverview A small card for tests: one fight won as picked, one lost,
 * one drawn, and one not yet fought.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {Card} from './cards';

/** A recap-ready card with every kind of outcome. */
export const TEST_CARD: Card = {
  id: 'ufc-999',
  title: 'UFC 999',
  subtitle: 'Alpha vs. Beta',
  date: '2026-08-22',
  rating: 7.4,
  poster: 'ufc_999_poster.jpg',
  location: 'Somewhere Arena',
  eventTime: '2026-08-22',
  fights: {
    'Ann Alpha vs. Bea Beta': {
      prediction: {winner: 'Ann Alpha', method: 'KO/TKO'},
      result: {winner: 'Ann Alpha', method: 'KO (punch)', time: 'R1 0:39'},
      bestOdds: {
        groundTruthProb: 0.6,
        bestOdds: {platform: 'FanDuel', odds: 150},
        bestEv: 0.5,
      },
    },
    'Cy Gamma vs. Di Delta': {
      prediction: {winner: 'Cy Gamma', method: 'Decision'},
      result: {winner: 'Di Delta', method: 'Decision (unanimous)'},
      bestOdds: {
        groundTruthProb: 0.7,
        bestOdds: {platform: 'BetMGM', odds: -200},
        bestEv: -0.05,
      },
    },
    'Ed Epsilon vs. Flo Zeta': {
      prediction: {winner: 'Ed Epsilon', method: 'Submission'},
      result: {winner: 'draw', method: 'Draw (split)'},
      bestOdds: {
        groundTruthProb: 0.5,
        bestOdds: {platform: 'Stake', odds: 100},
        bestEv: 0,
      },
    },
    'Gus Eta vs. Hal Theta': {
      prediction: {winner: 'Gus Eta', method: 'Decision'},
      result: null,
      bestOdds: null,
    },
  },
};
