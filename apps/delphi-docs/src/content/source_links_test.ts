/**
 * @fileoverview Tests for where "Show source" points.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 * @vitest-environment node
 */

import {describe, expect, it} from 'vitest';

import {classDoc} from '../api';
import {SOURCE_REF} from '../generated/source_ref';
import {sourceUrl} from './source_links';

describe('sourceUrl', () => {
  it("links a class's own line at the ref the manifest documents", () => {
    const doc = classDoc(
      'delphi.distributions.truncated.truncated_beta.TruncatedBeta',
    );
    expect(doc).toBeDefined();
    if (!doc) return;
    expect(sourceUrl(doc)).toBe(
      `https://github.com/ocular-ai/delphi.ai/blob/${SOURCE_REF}/` +
        `delphi/distributions/truncated/truncated_beta.py#L${doc.source.line}`,
    );
    expect(SOURCE_REF).not.toBe('master');
  });
});
