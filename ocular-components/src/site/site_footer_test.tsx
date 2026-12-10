/**
 * @fileoverview Tests for the shared footer.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen, within} from '@testing-library/react';
import {describe, expect, it} from 'vitest';

import {SiteFooter} from './site_footer';
import {SITE_APPS, SOCIAL_LINKS} from './site_links';

describe('SiteFooter', () => {
  it('links every profile, opening it in a new tab', () => {
    render(<SiteFooter />);
    for (const link of SOCIAL_LINKS) {
      const anchor = screen.getByRole('link', {name: link.label});
      expect(anchor).toHaveAttribute('href', link.href);
      expect(anchor).toHaveAttribute('target', '_blank');
    }
  });

  it('links every app of the site, one folder up, marking the current', () => {
    render(<SiteFooter current="mma" />);
    const site = screen.getByRole('navigation', {name: 'Site'});
    const links = within(site).getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual(
      SITE_APPS.map(app => `../${app.path}`),
    );
    expect(
      within(site).getByRole('link', {name: 'hardcore.MMA'}),
    ).toHaveAttribute('aria-current', 'page');
    expect(within(site).getByRole('link', {name: 'Home'})).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('links the apps from the homepage, which is the site root', () => {
    render(<SiteFooter current="home" />);
    const site = screen.getByRole('navigation', {name: 'Site'});
    expect(
      within(site)
        .getAllByRole('link')
        .map(link => link.getAttribute('href')),
    ).toEqual(['./', 'mma/', 'delphi/']);
  });
});
