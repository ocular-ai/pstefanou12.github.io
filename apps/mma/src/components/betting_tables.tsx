/**
 * @fileoverview The betting tables of an event page, computed from
 * cards.json: projected returns in a preview, profit and loss in a recap.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {
  bettingResults,
  formatAmerican,
  projectedReturns,
} from '../data/betting';
import {formatDollars, formatPercent} from '../data/format';
import {useEventCard} from './event_context';

function signClass(value: number): string {
  return value >= 0 ? 'positive' : 'negative';
}

function plural(count: number, noun: string): string {
  return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

/** A $1 bet on every pick at the best price, settled. */
export function BettingResults() {
  const {bets, pnl, returnPct} = bettingResults(useEventCard());
  if (bets.length === 0) return <p className="muted">No bets to settle.</p>;
  return (
    <div className="table-scroll">
      <table className="odds-table">
        <thead>
          <tr>
            <th>Fight</th>
            <th>Pick</th>
            <th>Result</th>
            <th>Best book</th>
            <th>Odds</th>
            <th>P&amp;L</th>
            <th>Return</th>
          </tr>
        </thead>
        <tbody>
          {bets.map(bet => (
            <tr key={bet.bout}>
              <td>{bet.bout}</td>
              <td>{bet.pick}</td>
              <td className={bet.correct ? 'positive' : 'negative'}>
                {bet.result} {bet.correct ? '✓' : '✗'}
              </td>
              <td>{bet.platform}</td>
              <td className="num">{formatAmerican(bet.odds)}</td>
              <td className={`num ${signClass(bet.pnl)}`}>
                {formatDollars(bet.pnl)}
              </td>
              <td className={`num ${signClass(bet.pnl)}`}>
                {formatPercent(bet.pnl * 100, 0)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5}>
              Total ({plural(bets.length, 'bet')} · ${bets.length} wagered)
            </td>
            <td className={`num ${signClass(pnl)}`}>{formatDollars(pnl)}</td>
            <td className={`num ${signClass(returnPct)}`}>
              {formatPercent(returnPct)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

/** A $1 bet on every pick at the best price, projected. */
export function ProjectedReturns() {
  const {bets, ev, profit} = projectedReturns(useEventCard());
  if (bets.length === 0) return <p className="muted">No odds yet.</p>;
  const wagered = bets.length;
  return (
    <div className="table-scroll">
      <table className="odds-table">
        <thead>
          <tr>
            <th>Fight</th>
            <th>Pick</th>
            <th>Win prob</th>
            <th>Best book</th>
            <th>Odds</th>
            <th>EV</th>
            <th>Profit</th>
            <th>Return</th>
          </tr>
        </thead>
        <tbody>
          {bets.map(bet => (
            <tr key={bet.bout}>
              <td>{bet.bout}</td>
              <td>{bet.pick}</td>
              <td className="num">{(bet.winProb * 100).toFixed(1)}%</td>
              <td>{bet.platform}</td>
              <td className="num">{formatAmerican(bet.odds)}</td>
              <td className={`num ${signClass(bet.ev)}`}>
                {formatDollars(bet.ev)}
              </td>
              <td className="num positive">{formatDollars(bet.profit)}</td>
              <td className="num positive">
                {formatPercent(bet.profit * 100)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan={5}>
              Total ({plural(wagered, 'pick')} · ${wagered} wagered)
            </td>
            <td className={`num ${signClass(ev)}`}>
              EV: {formatDollars(ev)} ({formatPercent((ev / wagered) * 100)})
            </td>
            <td className={`num ${signClass(profit)}`}>
              {formatDollars(profit)}
            </td>
            <td className={`num ${signClass(profit)}`}>
              {formatPercent((profit / wagered) * 100)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
