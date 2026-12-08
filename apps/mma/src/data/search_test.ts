/**
 * @fileoverview Tests for the event search index.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {searchEntries} from 'ocular-components';
import {describe, expect, it} from 'vitest';

import {CARDS} from './cards';
import {eventSearchEntries} from './search';
import {TEST_CARD} from './test_cards';

describe('eventSearchEntries', () => {
  it('lists each page of a card, found by its fighters', () => {
    const entries = eventSearchEntries([TEST_CARD], () => true);
    expect(entries.map(entry => [entry.to, entry.where])).toEqual([
      ['/recaps/ufc-999', 'Recap · August 22, 2026'],
      ['/previews/ufc-999', 'Preview · August 22, 2026'],
    ]);
    expect(searchEntries(entries, 'theta', 8)).toHaveLength(2);
  });

  it('leaves out pages a card does not have', () => {
    const entries = eventSearchEntries([TEST_CARD], kind => kind === 'recap');
    expect(entries.map(entry => entry.to)).toEqual(['/recaps/ufc-999']);
  });

  it('finds a real event by a fighter on its card', () => {
    const results = searchEntries(eventSearchEntries(CARDS), 'makhachev', 8);
    expect(results.map(entry => entry.to)).toContain('/recaps/ufc-330');
  });
});
