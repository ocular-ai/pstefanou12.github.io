/**
 * @fileoverview Tests for the shared footer.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {render, screen} from '@testing-library/react';
import {describe, expect, it} from 'vitest';

import {SiteFooter} from './site_footer';
import {SOCIAL_LINKS} from './site_links';

describe('SiteFooter', () => {
  it('links every profile, opening it in a new tab', () => {
    render(<SiteFooter />);
    for (const link of SOCIAL_LINKS) {
      const anchor = screen.getByRole('link', {name: link.label});
      expect(anchor).toHaveAttribute('href', link.href);
      expect(anchor).toHaveAttribute('target', '_blank');
    }
  });
});
