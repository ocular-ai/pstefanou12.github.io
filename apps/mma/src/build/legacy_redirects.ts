/**
 * @fileoverview Redirect pages at hardcore.MMA's old URLs (mma.html,
 * db/recaps/<id>.html, db/previews/<id>.html), so links shared before the
 * React app keep working. The build emits them; nothing is committed.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {readdirSync} from 'node:fs';
import {join} from 'node:path';
import type {Plugin} from 'vite';

/** A page to emit: its path under the app's root, and where it sends. */
export interface Redirect {
  readonly fileName: string;
  /** Relative to the redirect page itself. */
  readonly target: string;
}

/** The old URLs and their routes, for the given recap and preview ids. */
export function legacyRedirects(
  recapIds: readonly string[],
  previewIds: readonly string[],
): Redirect[] {
  return [
    {fileName: 'mma.html', target: './#/'},
    ...recapIds.map(id => ({
      fileName: `db/recaps/${id}.html`,
      target: `../../#/recaps/${id}`,
    })),
    ...previewIds.map(id => ({
      fileName: `db/previews/${id}.html`,
      target: `../../#/previews/${id}`,
    })),
  ];
}

/** A page that sends the browser on to `target`, with a fallback link. */
export function redirectPage(target: string): string {
  // Ids are slugs, but escape anyway: the target lands inside HTML and JS.
  const html = target.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return [
    '<!doctype html>',
    '<html lang="en">',
    '<meta charset="utf-8">',
    '<title>hardcore.MMA</title>',
    `<meta http-equiv="refresh" content="0; url=${html}">`,
    `<script>location.replace(${JSON.stringify(target)});</script>`,
    `<p>This page moved: <a href="${html}">continue to hardcore.MMA</a>.</p>`,
    '</html>',
    '',
  ].join('\n');
}

function mdxIds(dir: string): string[] {
  return readdirSync(dir)
    .filter(name => name.endsWith('.mdx'))
    .map(name => name.slice(0, -'.mdx'.length))
    .sort();
}

/** Emits a redirect page for every old URL of the content in `contentDir`. */
export function legacyRedirectsPlugin(contentDir: string): Plugin {
  return {
    name: 'mma-legacy-redirects',
    apply: 'build',
    generateBundle() {
      const redirects = legacyRedirects(
        mdxIds(join(contentDir, 'recaps')),
        mdxIds(join(contentDir, 'previews')),
      );
      for (const {fileName, target} of redirects) {
        this.emitFile({type: 'asset', fileName, source: redirectPage(target)});
      }
    },
  };
}
