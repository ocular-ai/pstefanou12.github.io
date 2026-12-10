/**
 * @fileoverview Tests for the shared navbar.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';

import {renderAt} from '../testing/render';
import {SiteHeader} from './site_header';

describe('SiteHeader', () => {
  it('links the site homepage one folder up, from every app', () => {
    renderAt(<SiteHeader brand={{name: 'hardcore.MMA'}} />);
    expect(screen.getByRole('link', {name: 'Site home'})).toHaveAttribute(
      'href',
      '../',
    );
  });

  it('links the repository only when given one', () => {
    renderAt(
      <SiteHeader
        brand={{name: 'delphi.ai'}}
        repositoryUrl="https://github.com/ocular-ai/delphi.ai"
      />,
    );
    expect(
      screen.getByRole('link', {name: 'delphi.ai on GitHub'}),
    ).toHaveAttribute('href', 'https://github.com/ocular-ai/delphi.ai');
  });

  it('shows the logo and name, or either alone', () => {
    const brand = {name: 'delphi.ai', logoSrc: 'logo.png'};
    const {container, unmount} = renderAt(<SiteHeader brand={brand} />);
    expect(container.querySelector('.brand-logo')).not.toBeNull();
    expect(screen.getByText('delphi.ai')).toBeInTheDocument();
    unmount();

    renderAt(<SiteHeader brand={brand} brandDisplay="name" />);
    expect(document.querySelector('.brand-logo')).toBeNull();
    expect(screen.getByText('delphi.ai')).toBeInTheDocument();
  });

  it('shows only the logo when asked, still naming the link', () => {
    const brand = {name: 'delphi.ai', logoSrc: 'logo.png'};
    renderAt(<SiteHeader brand={brand} brandDisplay="logo" />);
    expect(screen.queryByText('delphi.ai')).toBeNull();
    expect(screen.getByRole('link', {name: 'delphi.ai'})).toBeInTheDocument();
  });

  it('has no link home on the homepage', () => {
    renderAt(<SiteHeader brand={{name: 'Pat Stefanou'}} siteApp="home" />);
    expect(screen.queryByRole('link', {name: 'Site home'})).toBeNull();
  });
});
