/**
 * @fileoverview Smoke test of the deployed shape: the homepage, the MMA page
 * and the docs at /delphi/ with their navigation, search and theme.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';
import type {Page} from '@playwright/test';

test('the static pages are still served', async ({request}) => {
  expect((await request.get('./')).ok()).toBe(true);
  expect((await request.get('mma/mma.html')).ok()).toBe(true);
});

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

test('the MMA posters load under the site path', async ({page}) => {
  await page.goto('mma/mma.html');
  await expectImagesLoaded(page, '.blog-post img');
  await page.goto('mma/db/recaps/ufc-330.html');
  await expectImagesLoaded(page, 'img.event-poster');
  await page.goto('mma/db/previews/ufc-330.html');
  await expectImagesLoaded(page, 'img.event-poster');
});

test('the homepage links the delphi.ai docs and repository', async ({page}) => {
  await page.goto('./');
  await expect(page.getByRole('link', {name: 'Docs'})).toHaveAttribute(
    'href',
    'delphi/',
  );
  await expect(
    page.locator('a[href="https://github.com/ocular-ai/delphi.ai"]'),
  ).toHaveCount(1);
});

test('the docs land on their index with a card per part', async ({page}) => {
  await page.goto('delphi/');
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    'delphi.ai documentation',
  );
  await expect(page.locator('.card').first()).toBeVisible();
});

test('a model page renders its API reference', async ({page}) => {
  await page.goto('delphi/#/truncated-exponential');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Exponential');
  await expect(page.locator('#api-reference')).toBeVisible();
  await expect(page.locator('.katex').first()).toBeVisible();
});

test('search finds a model by its class name', async ({page, isMobile}) => {
  test.skip(isMobile, 'The search box collapses to an icon on phones.');
  await page.goto('delphi/');
  await page.getByRole('searchbox').fill('TruncatedPoisson');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/truncated-poisson$/);
});

test('the theme toggle switches to light and is remembered', async ({page}) => {
  await page.goto('delphi/');
  await page.getByRole('button', {name: 'Switch to light theme'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('the mobile drawer lists every part', async ({page, isMobile}) => {
  test.skip(!isMobile, 'The drawer exists only on narrow screens.');
  await page.goto('delphi/#/truncated-exponential');
  await page.getByRole('button', {name: 'Open navigation'}).click();
  // The navbar's tabs are hidden on phones but still list every part.
  const parts = await page.locator('.part-tab').count();
  expect(parts).toBeGreaterThan(1);
  await expect(page.locator('.sidebar.open .toc-part-title')).toHaveCount(
    parts,
  );
});

test('a section overview links every class in its package', async ({page}) => {
  await page.goto('delphi/#/distributions-truncated');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Truncated');
  await page.locator('a.card-link', {hasText: 'TruncatedPoisson'}).click();
  await expect(page).toHaveURL(/#\/truncated-poisson$/);
});

test('the transformations tab documents Pipeline', async ({page}) => {
  await page.goto('delphi/#/pipeline');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Pipeline');
  await expect(page.locator('#methods')).toBeVisible();
});
