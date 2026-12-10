/**
 * @fileoverview Vitest for the homepage: jsdom with the shared setup.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import react from '@vitejs/plugin-react';
import {defineConfig} from 'vitest/config';

// Vitest reads its config from the default export.
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    include: ['src/**/*_test.{ts,tsx}'],
    setupFiles: ['../../ocular-components/vitest.setup.ts'],
  },
});
