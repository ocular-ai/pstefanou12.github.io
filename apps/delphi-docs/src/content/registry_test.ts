/**
 * @fileoverview Keeps the navigation, the API manifest and the MDX pages
 * consistent: every page resolves, every MDX file and link has a page.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 * @vitest-environment node
 */

import {readFileSync, readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

import {titlesSections} from 'ocular-components';
import {describe, expect, it} from 'vitest';

import {MANIFEST, classDoc, packageDoc} from '../api';
import {EXAMPLES} from './examples';
import {PAPERS, pagesCiting} from './papers';
import {CLASS_PAGES, PAGES, PARTS, classPage, isBase} from './registry';
import type {MdxFolder} from './mdx';

const CONTENT_DIR = fileURLToPath(new URL('.', import.meta.url));
const SLUGS = new Set(PAGES.map(page => page.slug));

function mdxNames(folder: MdxFolder): string[] {
  return readdirSync(`${CONTENT_DIR}/${folder}`)
    .filter(name => name.endsWith('.mdx'))
    .map(name => name.replace(/\.mdx$/, ''));
}

function mdxTexts(): Array<[path: string, text: string]> {
  const folders: MdxFolder[] = ['guides', 'classes', 'packages'];
  return folders.flatMap(folder =>
    mdxNames(folder).map((name): [string, string] => {
      const path = `${folder}/${name}.mdx`;
      return [path, readFileSync(`${CONTENT_DIR}/${path}`, 'utf8')];
    }),
  );
}

describe('registry', () => {
  it('gives every page a unique slug', () => {
    expect(SLUGS.size).toBe(PAGES.length);
  });

  it('builds every package part from the manifest', () => {
    for (const part of PARTS) expect(part.sections.length).toBeGreaterThan(0);
    expect(PARTS.map(part => part.id)).toEqual(
      expect.arrayContaining(['distributions', 'stats', 'transformations']),
    );
  });

  it('orders the tabs, with Concepts after Get started', () => {
    expect(PARTS.map(part => part.title)).toEqual([
      'Get started',
      'Concepts',
      'Distributions',
      'Stats',
      'Transformations',
      'Learning',
      'PU learning',
      'Torchnomials',
      'Core',
      'Developer notes',
      'Citing',
    ]);
  });

  it('names every truncated class "Truncated <model>"', () => {
    const titles = CLASS_PAGES.filter(page =>
      page.className.startsWith('Truncated'),
    ).map(page => page.title);
    expect(titles.filter(title => !title.startsWith('Truncated '))).toEqual([]);
    expect(classPage('TruncatedBeta')?.title).toBe('Truncated Beta');
    expect(classPage('TruncatedLQR')?.title).toBe('Truncated LQR');
    expect(classPage('L1Regression')?.title).toBe('L1 Regression');
  });

  it('heads the sections of parts with subpackages, such as Truncated', () => {
    const distributions = PARTS.find(part => part.id === 'distributions');
    expect(distributions && titlesSections(distributions)).toBe(true);
    const learning = PARTS.find(part => part.id === 'learning');
    expect(learning && titlesSections(learning)).toBe(false);
    expect(distributions?.sections.map(section => section.title)).toEqual([
      'Truncated',
    ]);
  });

  it('opens PU learning with learning the truncation set', () => {
    const pu = PARTS.find(part => part.id === 'pu-learning');
    expect(pu?.sections[0].pages[0].slug).toBe('learning-the-truncation-set');
  });

  it('lists models before the bases they build on', () => {
    const stats = PARTS.find(part => part.id === 'stats');
    const truncated = stats?.sections[0].pages.map(page => page.slug) ?? [];
    expect(truncated.indexOf('truncated-binary-regression')).toBeGreaterThan(
      truncated.indexOf('truncated-probit-regression'),
    );
  });

  it('resolves every class page in the manifest', () => {
    expect(CLASS_PAGES.filter(page => !classDoc(page.key))).toEqual([]);
  });

  it('puts the truncated section first in each part that has one', () => {
    for (const part of PARTS) {
      const ids = part.sections.map(section => section.id);
      const truncated = ids.findIndex(id => id.endsWith('-truncated'));
      if (truncated !== -1) expect(truncated).toBe(0);
    }
  });

  it('has a page for every guide MDX file', () => {
    expect(mdxNames('guides').filter(slug => !SLUGS.has(slug))).toEqual([]);
  });

  it('has a class page for every class MDX file', () => {
    expect(mdxNames('classes').filter(name => !classPage(name))).toEqual([]);
  });

  it('has a package in the manifest for every package MDX file', () => {
    expect(mdxNames('packages').filter(name => !packageDoc(name))).toEqual([]);
  });

  it('only links MDX to pages that exist', () => {
    const broken = mdxTexts().flatMap(([path, text]) =>
      [...text.matchAll(/\]\(\/([a-z0-9-]+)\)/g)]
        .map(match => match[1])
        .filter(slug => !SLUGS.has(slug))
        .map(slug => `${path} → /${slug}`),
    );
    expect(broken).toEqual([]);
  });

  it('only names delphi modules and packages that exist', () => {
    // A dotted path is real if it is a module or a package above one. A
    // path ending in "_", from a pattern such as truncated_<family>.py,
    // only needs some module to start with it. delphi.ai is the repository.
    const real = new Set<string>();
    for (const module of MANIFEST.modules) {
      const parts = module.split('.');
      for (let depth = 1; depth <= parts.length; depth++) {
        real.add(parts.slice(0, depth).join('.'));
      }
    }
    const exists = (name: string) =>
      real.has(name) ||
      (name.endsWith('_') && MANIFEST.modules.some(m => m.startsWith(name)));
    const missing = mdxTexts().flatMap(([path, text]) =>
      [...text.matchAll(/\bdelphi(?:[./][a-z_][a-z0-9_]*)+/g)]
        .map(match => match[0].replace(/\//g, '.').replace(/\.py$/, ''))
        .filter(name => !name.startsWith('delphi.ai') && !exists(name))
        .map(name => `${path} → ${name}`),
    );
    expect(missing).toEqual([]);
  });

  it('shows an example on every model page', () => {
    // TruncatedLQR has no working test in delphi.ai to base one on.
    const exempt = new Set(['TruncatedLQR']);
    const mdxExample = (name: string) => {
      try {
        const text = readFileSync(`${CONTENT_DIR}/classes/${name}.mdx`, 'utf8');
        return text.includes('```python');
      } catch {
        return false;
      }
    };
    const missing = CLASS_PAGES.filter(page => {
      const doc = classDoc(page.key);
      return (
        doc &&
        !isBase(doc) &&
        !exempt.has(doc.name) &&
        !EXAMPLES[doc.name] &&
        !mdxExample(doc.name)
      );
    }).map(page => page.className);
    expect(missing).toEqual([]);
  });

  it('shows unknown truncation in every truncated distribution example', () => {
    const missing = Object.entries(EXAMPLES)
      .filter(([, code]) => code.includes('distributions.truncated'))
      .filter(
        ([, code]) =>
          !code.includes('(None') &&
          !code.includes('does not work for this family'),
      )
      .map(([name]) => name);
    expect(missing).toEqual([]);
  });

  it('only has examples for class pages', () => {
    expect(Object.keys(EXAMPLES).filter(name => !classPage(name))).toEqual([]);
  });

  it('cites every paper from at least one page', () => {
    const uncited = Object.keys(PAPERS).filter(
      key => pagesCiting(key).length === 0,
    );
    expect(uncited).toEqual([]);
  });
});
