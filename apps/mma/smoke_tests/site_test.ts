/**
 * @fileoverview Smoke test of hardcore.MMA at /mma/: the index and its
 * posters, event pages, search, the theme, and redirects from old URLs.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';
import type {Locator} from '@playwright/test';

// Every image has loaded: a broken path leaves naturalWidth at 0. Lazy
// images have no height until they load, so scroll to each one first.
async function expectImagesLoaded(images: Locator) {
  await expect(images.first()).toBeAttached();
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate(img => (img as HTMLImageElement).naturalWidth))
      .toBeGreaterThan(0);
  }
}

test('the index shows every card, with posters that load', async ({page}) => {
  await page.goto('mma/');
  // One tile per recapped card, under its year.
  await expect(page.locator('.year .event-tile')).toHaveCount(36);
  await expect(page.locator('.year h3').first()).toHaveText('2026');
  await expectImagesLoaded(page.locator('.event-tile img'));
  await expect(page.locator('.top-rated tbody tr')).toHaveCount(10);
  // The best card is in the high band, with its icon.
  await expect(
    page
      .locator('.top-rated tbody tr')
      .first()
      .getByRole('img', {name: 'A great card'}),
  ).toBeVisible();
});

test('a tile links its recap, and its preview when it has one', async ({
  page,
}) => {
  await page.goto('mma/');
  const tile = page.locator('.event-tile', {hasText: 'UFC 330'});
  await tile.getByRole('link', {name: 'Read the preview'}).click();
  await expect(page).toHaveURL(/#\/previews\/ufc-330$/);
  await page.goBack();
  await tile.locator('.event-tile-title').click();
  await expect(page).toHaveURL(/#\/recaps\/ufc-330$/);
});

test('betting amounts stay on one line', async ({page}) => {
  await page.goto('mma/#/recaps/ufc-330');
  const cell = page.locator('.odds-table td.num').first();
  await expect(cell).toHaveCSS('white-space', 'nowrap');
});

test('a recap shows its fights, picks and betting results', async ({page}) => {
  await page.goto('mma/#/recaps/ufc-330');
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    /^UFC 330: .+ Recap$/,
  );
  await expectImagesLoaded(page.locator('img.event-poster'));
  await expect(page.locator('.fight').first()).toBeVisible();
  await expect(page.locator('.fight-prediction').first()).toBeVisible();
  await expect(page.locator('#betting-results ~ .table-scroll')).toContainText(
    'wagered',
  );
  await page.getByRole('link', {name: 'Read the preview'}).click();
  await expect(page).toHaveURL(/#\/previews\/ufc-330$/);
  await expect(page.locator('.pick').first()).toContainText('Pick:');
});

test('an older recap shows its images', async ({page}) => {
  await page.goto('mma/#/recaps/ufc-322');
  await expectImagesLoaded(page.locator('img.figure'));
});

test('search finds an event by a fighter on its card', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The search box collapses to an icon on phones.');
  await page.goto('mma/');
  await page.getByRole('searchbox', {name: 'Search events'}).fill('makhachev');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#\/recaps\/ufc-330$/);
});

test('the theme chosen in the docs carries over', async ({page}) => {
  await page.emulateMedia({colorScheme: 'dark'});
  await page.goto('delphi/');
  await page.getByRole('button', {name: 'Switch to light theme'}).click();
  await page.goto('mma/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('old URLs redirect to their pages', async ({page}) => {
  await page.goto('mma/mma.html');
  await expect(page).toHaveURL(/\/mma\/#\/$/);
  await page.goto('mma/db/recaps/ufc-330.html');
  await expect(page).toHaveURL(/\/mma\/#\/recaps\/ufc-330$/);
  await expect(page.getByRole('heading', {level: 1})).toContainText('UFC 330');
  await page.goto('mma/db/previews/ufc-330.html');
  await expect(page).toHaveURL(/\/mma\/#\/previews\/ufc-330$/);
});

test('event pages fit a phone without sideways scrolling', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Only narrow screens can overflow.');
  for (const route of ['#/recaps/ufc-330', '#/previews/ufc-330', '#/']) {
    await page.goto(`mma/${route}`);
    await expect(page.locator('.fight, .shelf').first()).toBeVisible();
    const [scrollWidth, innerWidth] = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      window.innerWidth,
    ]);
    expect(scrollWidth, route).toBeLessThanOrEqual(innerWidth);
  }
});
