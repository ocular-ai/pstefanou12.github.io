/**
 * @fileoverview Smoke test of the homepage in the assembled site. It moves
 * to the homepage's app when the homepage is migrated.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {expect, test} from '@playwright/test';

test('the homepage is served', async ({request}) => {
  expect((await request.get('./')).ok()).toBe(true);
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
