/**
 * @fileoverview Tests for the redirect pages at hardcore.MMA's old URLs.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {describe, expect, it} from 'vitest';

import {legacyRedirects, redirectPage} from './legacy_redirects';

describe('legacyRedirects', () => {
  it('sends the old index and every old page to its route', () => {
    expect(legacyRedirects(['ufc-330'], ['ufc-331'])).toEqual([
      {fileName: 'mma.html', target: './#/'},
      {fileName: 'db/recaps/ufc-330.html', target: '../../#/recaps/ufc-330'},
      {
        fileName: 'db/previews/ufc-331.html',
        target: '../../#/previews/ufc-331',
      },
    ]);
  });
});

describe('redirectPage', () => {
  it('redirects by meta refresh and script, with a link to follow', () => {
    const page = redirectPage('../../#/recaps/ufc-330');
    expect(page).toContain(
      '<meta http-equiv="refresh" content="0; url=../../#/recaps/ufc-330">',
    );
    expect(page).toContain('location.replace("../../#/recaps/ufc-330")');
    expect(page).toContain('<a href="../../#/recaps/ufc-330">');
  });
});
