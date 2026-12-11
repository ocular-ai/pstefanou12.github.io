/**
 * @fileoverview What event pages' MDX renders with: the shared prose
 * components plus hardcore.MMA's own.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {PROSE_COMPONENTS} from 'ocular-components';

import {BettingResults, ProjectedReturns} from './betting_tables';
import {Figure} from './figure';
import {Fight, FightPreview, Reasoning} from './fight';
import {Tweet} from './tweet';

/** The components an event's MDX may use by name. */
export const MDX_COMPONENTS = {
  ...PROSE_COMPONENTS,
  BettingResults,
  Fight,
  FightPreview,
  Figure,
  ProjectedReturns,
  Reasoning,
  Tweet,
};
