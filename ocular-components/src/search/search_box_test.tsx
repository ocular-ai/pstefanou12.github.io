/**
 * @fileoverview Tests for the generic search box and the docs' Search.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it} from 'vitest';

import {TREE} from '../testing/fixtures';
import {renderAt} from '../testing/render';
import {Search} from './search';
import {SearchBox} from './search_box';
import type {SearchEntry} from './search_index';

const ENTRIES: readonly SearchEntry[] = [
  {
    to: '/recaps/ufc-330',
    title: 'UFC 330',
    where: 'Recap',
    text: 'ufc 330 islam makhachev',
  },
  {
    to: '/previews/ufc-330',
    title: 'UFC 330',
    where: 'Preview',
    text: 'ufc 330 islam makhachev',
  },
  {to: '/recaps/ufc-329', title: 'UFC 329', where: 'Recap', text: 'ufc 329'},
];

describe('SearchBox', () => {
  it('opens any entry route, not only docs pages', async () => {
    const user = userEvent.setup();
    renderAt(<SearchBox entries={ENTRIES} label="Search events" />);
    await user.type(
      screen.getByRole('searchbox', {name: 'Search events'}),
      'makhachev',
    );
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/previews/ufc-330',
    );
  });

  it('shows at most maxResults results', async () => {
    const user = userEvent.setup();
    renderAt(
      <SearchBox entries={ENTRIES} label="Search events" maxResults={1} />,
    );
    await user.type(screen.getByRole('searchbox'), 'ufc');
    expect(screen.getAllByRole('option')).toHaveLength(1);
  });

  it('says so when nothing matches', async () => {
    const user = userEvent.setup();
    renderAt(<SearchBox entries={ENTRIES} label="Search events" />);
    await user.type(screen.getByRole('searchbox'), 'zeta');
    expect(screen.getByText(/Nothing matches/)).toBeInTheDocument();
  });

  it('focuses on Ctrl+K', async () => {
    const user = userEvent.setup();
    renderAt(<SearchBox entries={ENTRIES} label="Search events" />);
    await user.keyboard('{Control>}k{/Control}');
    expect(screen.getByRole('searchbox')).toHaveFocus();
  });
});

describe('Search', () => {
  it('lists docs pages and opens the highlighted one on Enter', async () => {
    const user = userEvent.setup();
    renderAt(<Search tree={TREE} />);
    await user.type(
      screen.getByRole('searchbox', {name: 'Search the docs'}),
      'normal',
    );
    expect(screen.getAllByRole('option')).toHaveLength(2);
    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/coarsened-normal',
    );
  });
});
