/**
 * @fileoverview Builds hardcore.MMA into dist/, which the Pages workflow
 * serves at /mma/, with redirects at the pre-React URLs.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {fileURLToPath} from 'node:url';

import react from '@vitejs/plugin-react';
import {mdxPlugin, themeBootPlugin} from 'ocular-components/vite';
import {defineConfig} from 'vite';

import {legacyRedirectsPlugin} from './src/build/legacy_redirects';

const CONTENT_DIR = fileURLToPath(new URL('./src/content', import.meta.url));

// The card data and the libraries change on different schedules from the
// app, so each gets its own cacheable chunk.
function chunkFor(id: string): string | undefined {
  if (id.includes('data/cards.json')) return 'cards';
  if (id.includes('node_modules')) return 'vendor';
  return undefined;
}

// ocular-components/vite is TypeScript, so package.json runs Vite with
// `--configLoader runner`, which transpiles imported workspace sources.
// Vite reads its config from the default export, the one exception to the
// named-exports rule.
export default defineConfig({
  base: './',
  plugins: [
    mdxPlugin(),
    react({include: /\.(mdx|tsx|ts)$/}),
    themeBootPlugin(),
    legacyRedirectsPlugin(CONTENT_DIR),
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {output: {manualChunks: chunkFor}},
  },
});
