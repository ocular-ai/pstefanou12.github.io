/**
 * @fileoverview Tests for Citation and PaperBibtex.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it, vi} from 'vitest';

import {Citation, PaperBibtex} from './citation';
import type {Paper} from './citation';

const PAPER: Paper = {
  authors: 'Ann Bee',
  title: 'A Paper',
  venue: 'COLT',
  year: 2024,
  url: 'https://example.org/ab24',
};
const BIBTEX = '@inproceedings{ab24,\n  title = {{A Paper}},\n}';

describe('Citation', () => {
  it('links the title to the paper', () => {
    render(<Citation paper={PAPER} />);
    expect(screen.getByRole('link', {name: 'A Paper'})).toHaveAttribute(
      'href',
      'https://example.org/ab24',
    );
    expect(screen.getByText(/Ann Bee \(2024\)/)).toBeInTheDocument();
  });
});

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

  it('renders nothing for a paper without BibTeX', () => {
    const {container} = render(<PaperBibtex paper={PAPER} />);
    expect(container.innerHTML).toBe('');
  });
});
