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
});
