/**
 * @fileoverview The papers each class implements or builds on, as the
 * manifest records them: delphi.ai's models declare their papers, and a
 * class cites its bases' papers too.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MANIFEST, classDoc} from '../api';
import type {ClassDoc, Reference} from '../api';
import {CLASS_PAGES} from './registry';
import type {ClassEntry} from './registry';

/**
 * Papers delphi.ai's code builds on but the documented manifest does not
 * declare yet. Remove each once delphi.ai declares it.
 */
const SITE_PAPERS: readonly Reference[] = [
  {
    key: 'kkms08',
    authors:
      'Adam Tauman Kalai, Adam R. Klivans, Yishay Mansour, Rocco A. Servedio',
    title: 'Agnostically Learning Halfspaces',
    venue: 'SIAM Journal on Computing',
    year: 2008,
    url: 'https://www.cs.utexas.edu/~klivans/ag-long.pdf',
  },
  {
    key: 'lmz26',
    authors: 'Jane H. Lee, Anay Mehrotra, Manolis Zampetakis',
    title: 'Smoothed Analysis of Learning from Positive Samples',
    venue: 'STOC',
    year: 2026,
    url: 'https://arxiv.org/abs/2504.10428',
  },
];

/**
 * Papers a class builds on that the documented manifest omits, by class
 * name. Remove each once delphi.ai declares it on the class.
 */
const SITE_CITATIONS: Readonly<Record<string, readonly string[]>> = {
  L1Regression: ['kkms08'],
  PolynomialThreshold: ['kkms08'],
  ConstrainedRegression: ['lmz26', 'kkms08'],
  ConstrainedRegressionSet: ['lmz26'],
};

/**
 * Papers the documented manifest cites on a class whose method they do not
 * cover, by class name. Remove each once delphi.ai stops declaring it.
 */
const SITE_UNCITED: Readonly<Record<string, readonly string[]>> = {
  // Inherited from TruncatedClassification; the paper analyses only the
  // binary case, and the multinomial extension is delphi.ai's own.
  TruncatedMultinomialLogisticRegression: ['izd20'],
};

/** Every paper, by key, in key order. */
export const PAPERS: Readonly<Record<string, Reference>> = Object.fromEntries(
  [...Object.values(MANIFEST.references), ...SITE_PAPERS]
    .sort((a, b) => a.key.localeCompare(b.key))
    .map(paper => [paper.key, paper]),
);

/** Returns the papers a class cites, its bases' included, in key order. */
export function papersOf(doc: ClassDoc): Reference[] {
  const uncited = new Set(SITE_UNCITED[doc.name] ?? []);
  const keys = new Set(
    [...doc.references, ...(SITE_CITATIONS[doc.name] ?? [])].filter(
      key => !uncited.has(key),
    ),
  );
  return Object.values(PAPERS).filter(paper => keys.has(paper.key));
}

/** Returns the class pages citing a paper. */
export function pagesCiting(key: string): ClassEntry[] {
  return CLASS_PAGES.filter(page => {
    const doc = classDoc(page.key);
    return doc !== undefined && papersOf(doc).some(paper => paper.key === key);
  });
}
