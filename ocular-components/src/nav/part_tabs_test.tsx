/**
 * @fileoverview Tests for the navbar's tabs and their section menus.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {fireEvent, screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {describe, expect, it} from 'vitest';

import {TREE} from '../testing/fixtures';
import {renderAt} from '../testing/render';
import {PartTabs} from './part_tabs';

describe('PartTabs', () => {
  it('marks the current part', () => {
    renderAt(<PartTabs tree={TREE} />, 'truncated-poisson');
    expect(screen.getByRole('link', {name: 'Distributions'})).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it("opens a part's sections on hover and links to each", async () => {
    const user = userEvent.setup();
    renderAt(<PartTabs tree={TREE} />, 'installation');
    await user.hover(screen.getByRole('link', {name: 'Distributions'}));
    const menu = screen.getByRole('group', {name: 'Distributions sections'});
    expect(menu).toBeInTheDocument();
    // user-event moves the pointer out of the tab on a click; a real one
    // stays inside the tab's wrapper, which holds the menu.
    fireEvent.click(screen.getByRole('link', {name: 'Coarsened'}));
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/coarsened-normal',
    );
  });

  it('has no menu for a part of one section', async () => {
    const user = userEvent.setup();
    renderAt(<PartTabs tree={TREE} />, 'installation');
    const tab = screen.getByRole('link', {name: 'Get started'});
    await user.hover(tab);
    expect(screen.queryByRole('group')).toBeNull();
    expect(tab).not.toHaveAttribute('aria-expanded');
  });

  it('lists the one section of a part that names its sections', async () => {
    const user = userEvent.setup();
    const [start, distributions] = TREE.parts;
    const tree = {
      parts: [
        start,
        {
          ...distributions,
          titleSections: true,
          sections: [distributions.sections[0]],
        },
      ],
    };
    renderAt(<PartTabs tree={tree} />, 'installation');
    await user.hover(screen.getByRole('link', {name: 'Distributions'}));
    expect(
      screen.getByRole('group', {name: 'Distributions sections'}),
    ).toHaveTextContent('Truncated');
  });

  it('opens on keyboard focus and closes on Escape', async () => {
    const user = userEvent.setup();
    renderAt(<PartTabs tree={TREE} />, 'installation');
    await user.tab();
    await user.tab();
    const tab = screen.getByRole('link', {name: 'Distributions'});
    expect(tab).toHaveFocus();
    expect(tab).toHaveAttribute('aria-expanded', 'true');
    await user.tab();
    expect(screen.getByRole('link', {name: 'Truncated'})).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('group')).toBeNull();
    expect(tab).toHaveFocus();
  });
});
