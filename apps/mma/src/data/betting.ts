/**
 * @fileoverview Picks scored against results, and the $1-per-pick betting
 * tables: projected returns before an event, profit and loss after it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {Card, FightResult, Prediction} from './cards';

/** Results that are neither fighter's win. */
const NON_WINS: ReadonlySet<string> = new Set(['draw', 'no contest']);

/** Profit on a winning $1 bet at American odds. */
export function profitPerDollar(american: number): number {
  return american > 0 ? american / 100 : 100 / Math.abs(american);
}

/** American odds with their sign, e.g. "+130" or "-150". */
export function formatAmerican(american: number): string {
  return american > 0 ? `+${american}` : `${american}`;
}

/** Whether the pick named the winner; draws and no contests miss. */
export function isPickCorrect(
  prediction: Prediction,
  result: FightResult | null | undefined,
): boolean {
  if (!result) return false;
  const winner = result.winner.trim().toLowerCase();
  return (
    !NON_WINS.has(winner) && prediction.winner.trim().toLowerCase() === winner
  );
}

/** How a result reads in a table: "A wins", "Draw" or "No Contest". */
export function resultLabel(result: FightResult): string {
  const winner = result.winner.trim().toLowerCase();
  if (winner === 'draw') return 'Draw';
  if (winner === 'no contest') return 'No Contest';
  return `${result.winner} wins`;
}

/** Correct picks out of the picks whose fights happened. */
export interface PickScore {
  readonly correct: number;
  readonly total: number;
}

/** Scores a card's picks against its results. */
export function pickScore(card: Card): PickScore {
  let correct = 0;
  let total = 0;
  for (const fight of Object.values(card.fights ?? {})) {
    if (!fight.prediction?.winner || !fight.result) continue;
    total++;
    if (isPickCorrect(fight.prediction, fight.result)) correct++;
  }
  return {correct, total};
}

/** One $1 bet on a pick, at the best price, after the event. */
export interface SettledBet {
  readonly bout: string;
  readonly pick: string;
  readonly result: string;
  readonly correct: boolean;
  readonly platform: string;
  readonly odds: number;
  /** Profit or loss in dollars. */
  readonly pnl: number;
}

/** A card's settled bets and their total. */
export interface BettingResults {
  readonly bets: readonly SettledBet[];
  readonly pnl: number;
  /** Total profit or loss as a percentage of the amount wagered. */
  readonly returnPct: number;
}

/** Settles a $1 bet on every pick that had odds and a result. */
export function bettingResults(card: Card): BettingResults {
  const bets: SettledBet[] = [];
  for (const [bout, fight] of Object.entries(card.fights ?? {})) {
    const {prediction, result, bestOdds} = fight;
    if (!prediction?.winner || !result || !bestOdds) continue;
    const correct = isPickCorrect(prediction, result);
    bets.push({
      bout,
      pick: prediction.winner,
      result: resultLabel(result),
      correct,
      platform: bestOdds.bestOdds.platform,
      odds: bestOdds.bestOdds.odds,
      pnl: correct ? profitPerDollar(bestOdds.bestOdds.odds) : -1,
    });
  }
  const pnl = bets.reduce((sum, bet) => sum + bet.pnl, 0);
  return {bets, pnl, returnPct: bets.length ? (pnl / bets.length) * 100 : 0};
}

/** One $1 bet on a pick, at the best price, before the event. */
export interface ProjectedBet {
  readonly bout: string;
  readonly pick: string;
  /** The pick's win probability. */
  readonly winProb: number;
  readonly platform: string;
  readonly odds: number;
  /** Expected profit in dollars. */
  readonly ev: number;
  /** Profit in dollars if the pick wins. */
  readonly profit: number;
}

/** A card's projected bets and their totals. */
export interface ProjectedReturns {
  readonly bets: readonly ProjectedBet[];
  readonly ev: number;
  readonly profit: number;
}

/** Projects a $1 bet on every pick that has odds. */
export function projectedReturns(card: Card): ProjectedReturns {
  const bets: ProjectedBet[] = [];
  for (const [bout, fight] of Object.entries(card.fights ?? {})) {
    const {prediction, bestOdds} = fight;
    if (!prediction?.winner || !bestOdds) continue;
    bets.push({
      bout,
      pick: prediction.winner,
      winProb: bestOdds.groundTruthProb,
      platform: bestOdds.bestOdds.platform,
      odds: bestOdds.bestOdds.odds,
      ev: bestOdds.bestEv,
      profit: profitPerDollar(bestOdds.bestOdds.odds),
    });
  }
  return {
    bets,
    ev: bets.reduce((sum, bet) => sum + bet.ev, 0),
    profit: bets.reduce((sum, bet) => sum + bet.profit, 0),
  };
}

/** A rating's band, which colors it and picks its icon. */
export type RatingBand = 'high' | 'mid' | 'low';

/** The lowest rating in the high band. */
export const HIGH_RATING = 7;
/** The lowest rating in the mid band. */
export const MID_RATING = 5;

/** The band of a rating out of 10: 7 and up, 5 to 6.9, or under 5. */
export function ratingBand(rating: number): RatingBand {
  if (rating >= HIGH_RATING) return 'high';
  if (rating >= MID_RATING) return 'mid';
  return 'low';
}

/** Each band's icon and what it says about the card. */
export const RATING_ICONS: Readonly<
  Record<RatingBand, {readonly icon: string; readonly label: string}>
> = {
  high: {icon: '🔥', label: 'A great card'},
  mid: {icon: '👊', label: 'A decent card'},
  low: {icon: '💤', label: 'A dull card'},
};
