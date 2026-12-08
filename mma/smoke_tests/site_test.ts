/**
 * @fileoverview Smoke test of hardcore.MMA in the assembled site: its pages
 * are served and their posters load under the Pages sub-path.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';
import type {Page} from '@playwright/test';

// Every <img> on the page has loaded: a broken path leaves naturalWidth at 0.
async function expectImagesLoaded(page: Page, selector: string) {
  const images = page.locator(selector);
  await expect(images.first()).toBeVisible();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
}

test('the MMA index is served', async ({request}) => {
  expect((await request.get('mma/mma.html')).ok()).toBe(true);
});

test('the MMA posters load under the site path', async ({page}) => {
  await page.goto('mma/mma.html');
  await expectImagesLoaded(page, '.blog-post img');
  await page.goto('mma/db/recaps/ufc-330.html');
  await expectImagesLoaded(page, 'img.event-poster');
  await page.goto('mma/db/previews/ufc-330.html');
  await expectImagesLoaded(page, 'img.event-poster');
});
