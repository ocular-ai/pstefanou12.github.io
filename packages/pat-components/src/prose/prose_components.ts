/**
 * @fileoverview The components MDX prose renders elements with; apps spread
 * it into their own map to add components of their own.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Anchor} from './anchor';
import {Callout} from './callout';
import {CodeBlock} from './code_block';
import {ResultTable} from './result_table';
import {H2, H3, H4} from './section_heading';
import {Table} from './table';

/** Element overrides and the components MDX pages may use by name. */
export const PROSE_COMPONENTS = {
  h2: H2,
  h3: H3,
  h4: H4,
  pre: CodeBlock,
  a: Anchor,
  table: Table,
  Callout,
  ResultTable,
};
