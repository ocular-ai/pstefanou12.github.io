/**
 * @fileoverview Tests for parsing delphi.ai's docstrings.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 * @vitest-environment node
 */

import {describe, expect, it} from 'vitest';

import {classDoc} from '../api';
import {inlineParts, parseDocstring} from './docstring';

describe('parseDocstring', () => {
  it("turns L1Regression's Usage:: into a code block", () => {
    const doc = classDoc('delphi.learning.l1_regression.L1Regression');
    expect(parseDocstring(doc?.docstring ?? '')).toEqual([
      {
        kind: 'paragraph',
        text: 'Weighted least absolute deviations, by an interior point method.',
      },
      {
        kind: 'paragraph',
        text: 'Given per-row quantile levels, it fits weighted quantile regression.',
      },
      {kind: 'paragraph', text: 'Usage:'},
      {
        kind: 'code',
        code:
          'regression = L1Regression().fit(X, y, weights)\n' +
          'regression.coef_, regression.gap_',
      },
    ]);
  });

  it('keeps blank lines and indentation inside a literal block', () => {
    const text =
      'Example ::\n\n    for x in xs:\n        f(x)\n\n    g()\n\nAfter.';
    expect(parseDocstring(text)).toEqual([
      {kind: 'paragraph', text: 'Example'},
      {kind: 'code', code: 'for x in xs:\n    f(x)\n\ng()'},
      {kind: 'paragraph', text: 'After.'},
    ]);
  });

  it('reads a code-block directive', () => {
    const text = '.. code-block:: python\n\n    f(1)\n';
    expect(parseDocstring(text)).toEqual([{kind: 'code', code: 'f(1)'}]);
  });

  it('joins wrapped lines and reads "- " lists', () => {
    expect(parseDocstring('One\ntwo.\n\n- a\n- b')).toEqual([
      {kind: 'paragraph', text: 'One two.'},
      {kind: 'list', items: ['a', 'b']},
    ]);
  });
});

describe('inlineParts', () => {
  it('reads literals and roles as code', () => {
    expect(inlineParts('See :class:`~delphi.Trainer` and ``x``.')).toEqual([
      {code: false, text: 'See '},
      {code: true, text: 'delphi.Trainer'},
      {code: false, text: ' and '},
      {code: true, text: 'x'},
      {code: false, text: '.'},
    ]);
  });
});
