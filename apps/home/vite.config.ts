/**
 * @fileoverview Builds the homepage into dist/, which the Pages workflow
 * serves at the site root.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import react from '@vitejs/plugin-react';
import {themeBootPlugin} from 'ocular-components/vite';
import {defineConfig} from 'vite';

// ocular-components/vite is TypeScript, so package.json runs Vite with
// `--configLoader runner`, which transpiles imported workspace sources.
// Vite reads its config from the default export, the one exception to the
// named-exports rule.
export default defineConfig({
  base: './',
  plugins: [react(), themeBootPlugin()],
  build: {outDir: 'dist', emptyOutDir: true},
});
