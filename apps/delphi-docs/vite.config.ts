/**
 * @fileoverview Builds the delphi.ai docs into dist/, which the Pages
 * workflow serves at /delphi/.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import react from '@vitejs/plugin-react';
import {mdxPlugin, themeBootPlugin} from 'ocular-components/vite';
import {defineConfig} from 'vite';

// The manifest and the libraries change on different schedules from the
// app, so each gets its own cacheable chunk.
function chunkFor(id: string): string | undefined {
  if (id.includes('generated/api.json')) return 'api';
  if (id.includes('node_modules/katex')) return 'katex';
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
  ],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {output: {manualChunks: chunkFor}},
  },
});
