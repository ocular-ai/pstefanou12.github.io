/**
 * @fileoverview Tests for section headings and their copy-link button.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {act, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it, vi} from 'vitest';

import {renderAt} from '../testing/render';
import {H2, SectionHeading} from './section_heading';

describe('SectionHeading', () => {
  it('copies the URL of its section and shows it in the address', async () => {
    const user = userEvent.setup();
    renderAt(<H2 id="fit">Fitting</H2>, 'truncated-normal');
    await user.click(
      screen.getByRole('button', {name: 'Copy link to this section'}),
    );
    const copied = await navigator.clipboard.readText();
    expect(new URL(copied).pathname + new URL(copied).hash).toBe(
      '/truncated-normal#fit',
    );
    expect(screen.getByRole('button', {name: 'Link copied'})).toBeVisible();
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/truncated-normal#fit',
    );
  });

  it('says "Copied" for copiedMs, then offers to copy again', async () => {
    vi.useFakeTimers({shouldAdvanceTime: true});
    try {
      const user = userEvent.setup({advanceTimers: vi.advanceTimersByTime});
      renderAt(
        <H2 id="fit" copiedMs={300}>
          Fitting
        </H2>,
      );
      await user.click(
        screen.getByRole('button', {name: 'Copy link to this section'}),
      );
      expect(screen.getByRole('button', {name: 'Link copied'})).toBeVisible();
      act(() => {
        vi.advanceTimersByTime(300);
      });
      expect(
        screen.getByRole('button', {name: 'Copy link to this section'}),
      ).toBeVisible();
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders the requested level with the heading text', () => {
    renderAt(
      <SectionHeading level={3} id="methods">
        Methods
      </SectionHeading>,
    );
    const heading = screen.getByRole('heading', {level: 3});
    expect(heading).toHaveAttribute('id', 'methods');
    expect(heading).toHaveTextContent(/^Methods$/);
  });

  it('has no link button without an id', () => {
    renderAt(<H2>Untitled</H2>);
    expect(screen.queryByRole('button')).toBeNull();
  });
});
