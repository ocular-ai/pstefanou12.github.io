/**
 * @fileoverview Race results the homepage lists, most recent first.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** One race and its result. */
export interface RaceResult {
  readonly race: string;
  /** ISO date, YYYY-MM-DD. */
  readonly date: string;
  /** Finishing time, h:mm:ss, or "DNF". */
  readonly time: string;
}

/** Every result, most recent first. */
export const RACES: readonly RaceResult[] = [
  {
    race: 'California International Marathon 2024',
    date: '2024-12-08',
    time: '2:47:01',
  },
  {race: "Grandma's Marathon 2024", date: '2024-06-22', time: 'DNF'},
  {race: '70.3 Boulder 2024', date: '2024-06-08', time: '6:00:13'},
  {race: 'Cherry Blossom Half Marathon', date: '2024-03-24', time: '1:30:46'},
];
