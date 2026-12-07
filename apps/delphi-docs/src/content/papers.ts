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

/** Every paper, by key. */
export const PAPERS: Readonly<Record<string, Reference>> = MANIFEST.references;

/** Returns the papers a class cites, its bases' included, in key order. */
export function papersOf(doc: ClassDoc): Reference[] {
  const keys = new Set(doc.references);
  return Object.values(PAPERS).filter(paper => keys.has(paper.key));
}

/** Returns the class pages citing a paper. */
export function pagesCiting(key: string): ClassEntry[] {
  return CLASS_PAGES.filter(page => {
    const doc = classDoc(page.key);
    return doc !== undefined && papersOf(doc).some(paper => paper.key === key);
  });
}
