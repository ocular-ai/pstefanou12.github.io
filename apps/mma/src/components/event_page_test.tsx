/**
 * @fileoverview Renders real event pages: a recap with results, picks and
 * betting results, and a preview with picks from cards.json.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen, within} from '@testing-library/react';
import {MemoryRouter, Route, Routes} from 'react-router-dom';
import {describe, expect, it} from 'vitest';

import {cardById} from '../data/cards';
import {EventPage} from './event_page';

function renderAt(path: string) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{v7_startTransition: true, v7_relativeSplatPath: true}}
    >
      <main id="content">
        <Routes>
          <Route path="/recaps/:id" element={<EventPage kind="recap" />} />
          <Route path="/previews/:id" element={<EventPage kind="preview" />} />
          <Route path="/" element={<p>index</p>} />
        </Routes>
      </main>
    </MemoryRouter>,
  );
}

describe('EventPage', () => {
  it('renders a recap with results, scored picks and betting results', async () => {
    renderAt('/recaps/ufc-330');
    expect(
      screen.getByRole('heading', {level: 1, name: /^UFC 330: .+ Recap$/}),
    ).toBeInTheDocument();
    const fight = (
      await screen.findByRole('heading', {level: 3, name: /^Jalin Turner vs\./})
    ).closest('section');
    if (!fight) throw new Error('A fight heading sits in its section.');
    expect(within(fight).getByText(/KO \(punches\)/)).toBeInTheDocument();
    expect(within(fight).getByText(/Prediction:/).parentElement).toHaveClass(
      'fight-prediction',
    );
    expect(screen.getByText(/Picks:/)).toBeInTheDocument();
    expect(screen.getByRole('table')).toHaveTextContent('wagered');
    expect(
      screen.getByRole('link', {name: 'Read the preview'}),
    ).toHaveAttribute('href', '/previews/ufc-330');
  });

  it('renders a preview with each pick from cards.json', async () => {
    renderAt('/previews/ufc-330');
    const card = cardById('ufc-330');
    const pick =
      card?.fights?.['Islam Makhachev(c) vs. Ian Machado Garry']?.prediction
        ?.winner;
    expect(pick).toBeTruthy();
    const heading = await screen.findByRole('heading', {
      level: 3,
      name: /^Islam Makhachev/,
    });
    const section = heading.closest('section');
    if (!section) throw new Error('A fight heading sits in its section.');
    expect(within(section).getByText(/Pick:/).parentElement).toHaveTextContent(
      `Pick: ${pick}`,
    );
  });

  it('renders an older recap from the results its page carries', async () => {
    renderAt('/recaps/ufc-320');
    expect(await screen.findAllByText(/Result:/)).not.toHaveLength(0);
  });

  it('sends an unknown event to the index', () => {
    renderAt('/recaps/ufc-0');
    expect(screen.getByText('index')).toBeInTheDocument();
  });
});
