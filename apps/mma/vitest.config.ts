/**
 * @fileoverview Vitest for hardcore.MMA: jsdom, with the MDX pipeline so
 * tests can render event pages.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import react from '@vitejs/plugin-react';
import {mdxPlugin} from 'ocular-components/vite';
import {defineConfig} from 'vitest/config';

// Vitest reads its config from the default export.
export default defineConfig({
  plugins: [mdxPlugin(), react({include: /\.(mdx|tsx|ts)$/})],
  test: {
    environment: 'jsdom',
    include: ['src/**/*_test.{ts,tsx}'],
    setupFiles: ['../../ocular-components/vitest.setup.ts'],
  },
});
