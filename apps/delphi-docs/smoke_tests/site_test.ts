/**
 * @fileoverview Smoke test of the delphi.ai docs in the assembled site, at
 * /delphi/: their pages, navigation, search and theme.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';

test('the docs land on their index, listing every part', async ({page}) => {
  await page.goto('delphi/');
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    'delphi.ai documentation',
  );
  await expect(page.locator('.toctree-part')).toContainText([
    'Get started',
    'Distributions',
  ]);
  await expect(page.locator('.card')).toHaveCount(0);
});

test('a model page renders its API reference', async ({page}) => {
  await page.goto('delphi/#/truncated-exponential');
  await expect(page.getByRole('heading', {level: 1})).toHaveText(
    'Truncated Exponential',
  );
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

test('the docs start beige in the system mode', async ({page}) => {
  await page.emulateMedia({colorScheme: 'dark'});
  await page.goto('delphi/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-palette', 'beige');
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('the theme toggle switches to light and is remembered', async ({page}) => {
  await page.emulateMedia({colorScheme: 'dark'});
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
  await page.locator('.class-summary a', {hasText: 'TruncatedPoisson'}).click();
  await expect(page).toHaveURL(/#\/truncated-poisson$/);
});

test('the sidebar heads Distributions with Truncated', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The sidebar is a drawer on phones.');
  await page.goto('delphi/#/truncated-beta');
  await expect(
    page.locator('.sidebar').getByRole('button', {name: /Truncated/}),
  ).toBeVisible();
});

test("hovering a tab lists its part's sections", async ({page, isMobile}) => {
  test.skip(isMobile, 'The navbar tabs are hidden on phones.');
  await page.goto('delphi/');
  await page.locator('.part-tab', {hasText: 'Stats'}).hover();
  const menu = page.getByRole('group', {name: 'Stats sections'});
  await expect(menu.getByRole('link')).toHaveText([
    'Truncated',
    'Linear',
    'Shared',
  ]);
  await menu.getByRole('link', {name: 'Linear'}).click();
  await expect(page).toHaveURL(/#\/stats-linear$/);
});

test("a docstring's Usage:: block renders as code", async ({page}) => {
  await page.goto('delphi/#/polynomial-threshold');
  await expect(page.locator('.docstring pre code')).toContainText(
    'learned.fit(X, y)',
  );
  await expect(page.getByText('Usage::')).toHaveCount(0);
  // The summary is the lead, not repeated by the docstring.
  await expect(
    page.getByText('of a polynomial fit to 0/1 labels', {exact: false}),
  ).toHaveCount(1);
});

test('a model page shows a runnable example and its papers', async ({page}) => {
  await page.goto('delphi/#/l1-regression');
  await expect(page.locator('#example')).toBeVisible();
  await expect(
    page.getByText('Agnostically Learning Halfspaces').first(),
  ).toBeVisible();
});

test('optional types read Optional[...], and estimates have no blank column', async ({
  page,
}) => {
  await page.goto('delphi/#/truncated-beta');
  await expect(page.locator('.api-type', {hasText: '| None'})).toHaveCount(0);
  await expect(
    page.locator('.api-type', {hasText: 'Optional['}).first(),
  ).toBeVisible();
  await expect(page.locator('.estimates th')).toHaveText([
    'Iterate',
    'concentration0_',
    'concentration1_',
    'Meaning',
  ]);
});

test('the transformations tab documents Pipeline', async ({page}) => {
  await page.goto('delphi/#/pipeline');
  await expect(page.getByRole('heading', {level: 1})).toHaveText('Pipeline');
  await expect(page.locator('#methods')).toBeVisible();
});

test('a section URL opens the page at that section', async ({page}) => {
  await page.goto('delphi/#/truncated-exponential#hyperparameters');
  await expect(page.locator('#hyperparameters')).toBeInViewport();
});

test('a heading copies a link that reopens at its section', async ({
  page,
  context,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('delphi/#/truncated-exponential');
  const heading = page.locator('#hyperparameters');
  await heading.hover();
  await heading
    .getByRole('button', {name: 'Copy link to this section'})
    .click();
  await expect(
    heading.getByRole('button', {name: 'Link copied'}),
  ).toBeVisible();
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  expect(copied).toMatch(/\/delphi\/#\/truncated-exponential#hyperparameters$/);
  await expect(page).toHaveURL(copied);

  const reopened = await context.newPage();
  await reopened.goto(copied);
  await expect(reopened.locator('#hyperparameters')).toBeInViewport();
});

test('a stored theme is applied before the app loads', async ({page}) => {
  await page.goto('delphi/');
  await page.evaluate(() => {
    localStorage.setItem('pat-theme', 'dark');
    localStorage.setItem('pat-palette', 'dracula');
  });
  // Block the app's scripts: only the inline boot script can set the theme.
  await page.route('**/*.js', route => route.abort());
  await page.reload();
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await expect(html).toHaveAttribute('data-palette', 'dracula');
});

test('the palette carries from the docs to hardcore.MMA', async ({page}) => {
  await page.goto('delphi/');
  await page.getByRole('button', {name: 'Color palette'}).click();
  await page.getByRole('menuitemradio', {name: 'Dracula'}).click();
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'dracula');
  await page.goto('mma/');
  await expect(page.locator('html')).toHaveAttribute('data-palette', 'dracula');
});

test('collapsing the sidebar swaps the navbar name for the logo', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The sidebar is a drawer on phones.');
  await page.goto('delphi/#/truncated-beta');
  const brand = page.locator('.topbar .brand');
  await expect(brand.locator('.brand-name')).toHaveText('delphi.ai');
  await expect(brand.locator('.brand-logo')).toHaveCount(0);

  await page.getByRole('button', {name: 'Collapse navigation'}).click();
  await expect(brand.locator('.brand-name')).toHaveCount(0);
  const logo = brand.locator('.brand-logo');
  await expect(logo).toBeVisible();
  expect(
    await logo.evaluate(img => (img as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);

  // Remembered on the next visit.
  await page.reload();
  const expand = page.getByRole('button', {name: 'Expand navigation'});
  await expect(expand).toBeVisible();
  await expand.click();
  await expect(brand.locator('.brand-name')).toHaveText('delphi.ai');
  await expect(
    page
      .locator('.sidebar')
      .getByRole('link', {name: 'Truncated Beta', exact: true}),
  ).toBeVisible();
});

test('hovering Distributions lists its Truncated section', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'The navbar tabs are hidden on phones.');
  await page.goto('delphi/');
  await page.locator('.part-tab', {hasText: 'Distributions'}).hover();
  await expect(
    page.getByRole('group', {name: 'Distributions sections'}).getByRole('link'),
  ).toHaveText(['Truncated']);
});

test('a model page shows its example after the API reference', async ({
  page,
}) => {
  await page.goto('delphi/#/truncated-probit-regression');
  const order = await page
    .locator('h2')
    .evaluateAll(headings => headings.map(h => h.id));
  expect(order.indexOf('example')).toBeGreaterThan(
    order.indexOf('api-reference'),
  );
  expect(order.indexOf('example')).toBeLessThan(order.indexOf('references'));
});
