/**
 * @fileoverview How dates and money read on the site.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

const LONG_DATE = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  // Card dates are calendar days; read in UTC so no timezone shifts them.
  timeZone: 'UTC',
});

/** "2026-08-22" as "August 22, 2026". */
export function formatDate(isoDate: string): string {
  return LONG_DATE.format(new Date(isoDate));
}

/** Dollars with a sign: "+$1.25", "-$1.00". */
export function formatDollars(amount: number): string {
  return `${amount >= 0 ? '+' : '-'}$${Math.abs(amount).toFixed(2)}`;
}

/** A percentage with a sign: "+12.5%". */
export function formatPercent(value: number, digits = 1): string {
  return `${value >= 0 ? '+' : ''}${value.toFixed(digits)}%`;
}
