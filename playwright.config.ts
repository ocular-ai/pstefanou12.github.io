/**
 * @fileoverview Playwright smoke tests of the assembled site (`just site`),
 * served the way GitHub Pages serves it. Each app keeps its own tests in its
 * `smoke_tests/` folder.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {defineConfig, devices} from '@playwright/test';

const PORT = 8765;

// GitHub Pages serves the site under the repository's name, not at the
// domain root, so the smoke test does too: root-absolute paths fail here.
const SITE_PATH = 'pstefanou12.github.io';

// CI installs Playwright's own Chromium; locally, CHROMIUM_PATH can point at
// any installed Chromium instead of downloading one.
const executablePath = process.env.CHROMIUM_PATH || undefined;

// Playwright reads its config from the default export.
export default defineConfig({
  testDir: '.',
  testMatch: '**/smoke_tests/*_test.ts',
  // _site/ and _serve/ hold the built site, which copies the static mma/.
  testIgnore: ['**/node_modules/**', '_site/**', '_serve/**'],
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}/${SITE_PATH}/`,
    launchOptions: {executablePath},
  },
  projects: [
    {
      name: 'desktop',
      use: {...devices['Desktop Chrome'], launchOptions: {executablePath}},
    },
    {
      name: 'mobile',
      use: {...devices['Pixel 7'], launchOptions: {executablePath}},
    },
  ],
  webServer: {
    command: [
      'rm -rf _serve && mkdir _serve',
      `ln -s ../_site _serve/${SITE_PATH}`,
      `python3 -m http.server ${PORT} -d _serve`,
    ].join(' && '),
    url: `http://localhost:${PORT}/${SITE_PATH}/delphi/`,
    reuseExistingServer: false,
  },
});
