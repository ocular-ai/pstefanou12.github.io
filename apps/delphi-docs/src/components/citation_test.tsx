/**
 * @fileoverview Tests for Citation and PaperBibtex.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it, vi} from 'vitest';

import {PaperBibtex} from './citation';
import type {CitablePaper} from './citation';

const PAPER: CitablePaper = {
  key: 'ab24',
  authors: 'Ann Bee',
  title: 'A Paper',
  venue: 'COLT',
  year: 2024,
  url: 'https://example.org/ab24',
};
const BIBTEX = '@inproceedings{ab24,\n  title = {{A Paper}},\n}';

describe('PaperBibtex', () => {
  it('shows the BibTeX entry, to copy', async () => {
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: {writeText},
      configurable: true,
    });
    render(<PaperBibtex paper={{...PAPER, bibtex: BIBTEX}} />);
    await user.click(screen.getByText('BibTeX'));
    await user.click(screen.getByRole('button', {name: 'Copy code'}));
    expect(writeText).toHaveBeenCalledWith(BIBTEX);
  });

  it('renders nothing for a manifest without BibTeX', () => {
    const {container} = render(<PaperBibtex paper={PAPER} />);
    expect(container.innerHTML).toBe('');
  });
});
