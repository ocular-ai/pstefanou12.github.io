/**
 * @fileoverview Smoke test of the homepage in the assembled site, and of the
 * links that tie it and every app together.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';
import type {Page} from '@playwright/test';

// The site root, wherever Pages serves it: the baseURL's path.
function expectAtHomepage(page: Page) {
  return expect(page).toHaveURL(/\/pstefanou12\.github\.io\/(index\.html)?$/);
}

test('the homepage is served', async ({request}) => {
  expect((await request.get('./')).ok()).toBe(true);
});

test('the homepage links the delphi.ai docs and repository', async ({page}) => {
  await page.goto('./');
  await expect(
    page.getByRole('link', {name: 'Docs', exact: true}),
  ).toHaveAttribute('href', 'delphi/');
  await expect(
    page.locator('a[href="https://github.com/ocular-ai/delphi.ai"]'),
  ).toHaveCount(1);
});

test('the homepage links hardcore.MMA', async ({page}) => {
  await page.goto('./');
  await expect(
    page.getByRole('main').getByRole('link', {name: 'hardcore.MMA'}),
  ).toHaveAttribute('href', 'mma/');
});

test('the homepage, MMA and docs pages all link to each other', async ({
  page,
}) => {
  // Homepage to a docs page.
  await page.goto('./');
  await page.getByRole('link', {name: 'Docs', exact: true}).click();
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    'delphi.ai documentation',
  );
  await page.locator('.toctree ul a').first().click();
  await expect(page).toHaveURL(/\/delphi\/#\/[a-z-]+$/);
  await expect(page.locator('.content h1')).toBeVisible();

  // A docs page back to the homepage, through the footer.
  const docsFooter = page.getByRole('navigation', {name: 'Site'});
  await expect(
    docsFooter.getByRole('link', {name: 'delphi.ai docs'}),
  ).toHaveAttribute('aria-current', 'page');
  await docsFooter.getByRole('link', {name: 'Home'}).click();
  await expectAtHomepage(page);

  // Homepage to an MMA recap.
  await page
    .getByRole('main')
    .getByRole('link', {name: 'hardcore.MMA'})
    .click();
  await page.locator('.event-tile-title').first().click();
  await expect(page).toHaveURL(/\/mma\/#\/(recaps|previews)\/[a-z0-9-]+$/);
  await expect(page.getByRole('heading', {level: 1})).toBeVisible();

  // MMA to the docs, through the footer, and to the homepage, through the
  // navbar.
  await page
    .getByRole('navigation', {name: 'Site'})
    .getByRole('link', {name: 'delphi.ai docs'})
    .click();
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    'delphi.ai documentation',
  );
  await page.getByRole('link', {name: 'Site home'}).click();
  await expectAtHomepage(page);
});

test('the homepage greets, themes and links the profiles like every app', async ({
  page,
}) => {
  await page.emulateMedia({reducedMotion: 'reduce'});
  await page.goto('./');
  await expect(page.locator('.home-greeting')).toContainText(
    'Welcome to my website!',
  );
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'beige');
  await page.getByRole('button', {name: 'Color palette'}).click();
  await page.getByRole('menuitemradio', {name: 'Dracula'}).click();
  await page.goto('delphi/');
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'dracula');
  await page.goto('./');
  const profiles = page.getByRole('navigation', {name: 'Profiles'});
  await expect(profiles.getByRole('link')).toHaveCount(4);
  await expect(page.getByRole('link', {name: 'Resume'})).toHaveAttribute(
    'href',
    'resources/patroklos_cv.pdf',
  );
});

test('the greeting fills the first screen alone, then the navbar drops in', async ({
  page,
}) => {
  await page.goto('./');
  const header = page.locator('.home-header');
  // While "Hi, I'm Pat." is typed, nothing else is on screen.
  await expect(page.locator('.home-greeting')).toContainText("Hi, I'm Pat.");
  await expect(header).toBeHidden();
  await expect(page.locator('#about-me')).not.toBeInViewport();
  // "Welcome to my website!" replaces it, and then the navbar appears.
  await expect(page.locator('.home-greeting')).toHaveText(
    /^Welcome to my website!/,
    {timeout: 15000},
  );
  await expect(header).toBeVisible();
  await expect(page.locator('.home-greeting')).not.toContainText(
    "Hi, I'm Pat.",
  );
});
