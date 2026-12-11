/**
 * @fileoverview Tests for the table of a model's estimates.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen, within} from '@testing-library/react';
import {describe, expect, it} from 'vitest';

import {classDoc} from '../../api';
import {EstimateList} from './estimate_list';

const BETA = 'delphi.distributions.truncated.truncated_beta.TruncatedBeta';

describe('EstimateList', () => {
  it('heads a column per named estimate, with no blank column', () => {
    const doc = classDoc(BETA);
    expect(doc?.estimates).toContain('');
    render(<EstimateList estimates={doc?.estimates ?? []} />);
    const headers = screen
      .getAllByRole('columnheader')
      .map(header => header.textContent);
    expect(headers).toEqual([
      'Iterate',
      'concentration0_',
      'concentration1_',
      'Meaning',
    ]);
  });

  it('names each iterate once, then its estimates', () => {
    render(<EstimateList estimates={['', 'rate_']} />);
    const [, avg] = screen.getAllByRole('row');
    const cells = within(avg)
      .getAllByRole('cell')
      .map(cell => cell.textContent);
    expect(cells.slice(0, 2)).toEqual(['avg_', 'avg_rate_']);
  });
});
