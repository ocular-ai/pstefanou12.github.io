/**
 * @fileoverview Tests for the sidebar.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {beforeAll, describe, expect, it} from 'vitest';

import {TREE} from '../testing/fixtures';
import {renderAt} from '../testing/render';
import {SIDEBAR_STORAGE_KEY, Sidebar, useSidebarState} from './sidebar';

beforeAll(() => {
  // jsdom has no layout, so no scrollIntoView.
  Element.prototype.scrollIntoView = () => {};
});

describe('Sidebar', () => {
  it('shows only the current part, with the page marked active', () => {
    renderAt(<Sidebar tree={TREE} open={false} />, 'truncated-poisson');
    expect(screen.queryByText('Installation')).toBeNull();
    expect(screen.getByRole('link', {name: 'Poisson'})).toHaveClass('active');
  });

  it('lists every part off the tree and in the drawer', () => {
    renderAt(<Sidebar tree={TREE} open={false} />, '');
    expect(screen.getByText('Installation')).toBeInTheDocument();
    renderAt(<Sidebar tree={TREE} open />, 'truncated-poisson');
    expect(screen.getAllByText('Installation')).toHaveLength(2);
  });

  it('collapses a section', async () => {
    const user = userEvent.setup();
    renderAt(<Sidebar tree={TREE} open={false} />, 'truncated-poisson');
    await user.click(screen.getByRole('button', {name: /Coarsened/}));
    expect(screen.queryByText('Coarsened normal')).toBeNull();
    expect(screen.getByText('Poisson')).toBeInTheDocument();
  });

  it('omits the heading of a part with one section', () => {
    renderAt(<Sidebar tree={TREE} open={false} />, 'quickstart');
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('heads a single section when the part asks for it', () => {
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
    renderAt(<Sidebar tree={tree} open={false} />, 'truncated-poisson');
    expect(screen.getByRole('button', {name: /Truncated/})).toBeInTheDocument();
  });

  it('collapses to a rail showing the logo, remembered, and expands from it', async () => {
    localStorage.clear();
    const user = userEvent.setup();
    const brand = {name: 'delphi.ai', logoSrc: 'logo.png'};
    function Collapsible() {
      const [state, setState] = useSidebarState();
      return (
        <Sidebar
          tree={TREE}
          open={false}
          brand={brand}
          state={state}
          onStateChange={setState}
        />
      );
    }
    const {unmount} = renderAt(<Collapsible />, 'truncated-poisson');
    expect(screen.getByText('delphi.ai')).toBeInTheDocument();
    await user.click(screen.getByRole('button', {name: 'Collapse navigation'}));
    expect(screen.queryByText('Poisson')).toBeNull();
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('collapsed');
    const expand = screen.getByRole('button', {name: 'Expand navigation'});
    expect(expand.querySelector('img')).toHaveAttribute('src', 'logo.png');

    // A later visit starts collapsed.
    unmount();
    renderAt(<Collapsible />, 'truncated-poisson');
    await user.click(screen.getByRole('button', {name: 'Expand navigation'}));
    expect(screen.getByText('Poisson')).toBeInTheDocument();
    expect(localStorage.getItem(SIDEBAR_STORAGE_KEY)).toBe('expanded');
  });

  it('never collapses the mobile drawer', () => {
    renderAt(
      <Sidebar tree={TREE} open state="collapsed" onStateChange={() => {}} />,
      'truncated-poisson',
    );
    expect(screen.getByText('Poisson')).toBeInTheDocument();
  });
});
