/**
 * @fileoverview Checks every MDX page against cards.json and public/img/: a
 * page names a real card, its fights name that card's fights (or carry their
 * own result or pick when the card has no data for them), and every image
 * exists.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {existsSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

import {describe, expect, it} from 'vitest';

import {CARDS, cardById} from '../data/cards';
import {PAGES} from './registry';
import type {EventKind} from './registry';

const SOURCES = import.meta.glob<string>('./*/*.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
});

// jsdom replaces URL, so build the path from the module's file path.
const IMG_DIR = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../public/img/',
);

interface Tag {
  readonly name: string;
  readonly attrs: Readonly<Record<string, string>>;
}

// The JSX tags of a page, with their string attributes (bout="...").
function tagsOf(source: string, names: readonly string[]): Tag[] {
  const tags: Tag[] = [];
  const pattern = new RegExp(`<(${names.join('|')})\\b([^>]*?)/?>`, 'g');
  for (const [, name, rest] of source.matchAll(pattern)) {
    const attrs: Record<string, string> = {};
    for (const [, key, quoted, braced] of rest.matchAll(
      /(\w+)=(?:"([^"]*)"|\{([^}]*)\})/g,
    )) {
      attrs[key] = quoted ?? braced;
    }
    tags.push({name, attrs});
  }
  return tags;
}

function pagesOf(kind: EventKind): Array<[string, string]> {
  return Object.entries(SOURCES)
    .filter(([path]) => path.startsWith(`./${kind}s/`))
    .map(([path, source]) => [
      path.replace(/^.*\//, '').replace(/\.mdx$/, ''),
      source,
    ]);
}

describe('event pages', () => {
  it('are all loadable, and each names a card', () => {
    expect(Object.keys(SOURCES).length).toBe(
      Object.keys(PAGES.recap).length + Object.keys(PAGES.preview).length,
    );
    for (const kind of ['recap', 'preview'] as const) {
      for (const [id] of pagesOf(kind)) {
        expect(cardById(id), `${kind} ${id}`).toBeDefined();
      }
    }
  });

  it("name their card's fights, or carry the result a card lacks", () => {
    for (const [id, source] of pagesOf('recap')) {
      const fights = cardById(id)?.fights ?? {};
      for (const {attrs} of tagsOf(source, ['Fight'])) {
        const known = attrs.bout in fights;
        expect(known || 'result' in attrs, `${id}: ${attrs.bout}`).toBe(true);
        if (known && fights[attrs.bout].result) {
          expect('result' in attrs, `${id}: ${attrs.bout} result`).toBe(false);
        }
      }
    }
  });

  it("name their card's fights, or carry the pick a card lacks", () => {
    for (const [id, source] of pagesOf('preview')) {
      const fights = cardById(id)?.fights ?? {};
      for (const {attrs} of tagsOf(source, ['FightPreview'])) {
        const stored = fights[attrs.bout]?.prediction?.winner;
        // pick="" says the writer made no pick, so a typo in bout still fails.
        expect(stored || 'pick' in attrs, `${id}: ${attrs.bout}`).toBeTruthy();
        if (stored) expect('pick' in attrs, `${id}: ${attrs.bout}`).toBe(false);
      }
    }
  });

  it('show only images that exist', () => {
    for (const [path, source] of Object.entries(SOURCES)) {
      for (const {attrs} of tagsOf(source, ['Figure'])) {
        expect(existsSync(IMG_DIR + attrs.src), `${path}: ${attrs.src}`).toBe(
          true,
        );
      }
    }
  });
});

describe('cards', () => {
  it('each have a poster that exists', () => {
    for (const card of CARDS) {
      expect(existsSync(IMG_DIR + card.poster), card.id).toBe(true);
    }
  });
});
