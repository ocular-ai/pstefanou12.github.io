/**
 * @fileoverview Playwright smoke test of the assembled site (`just site`),
 * served the way GitHub Pages serves it.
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
  testDir: './smoke_tests',
  testMatch: '*_test.ts',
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
    cwd: '../..',
    url: `http://localhost:${PORT}/${SITE_PATH}/delphi/`,
    reuseExistingServer: false,
  },
});
