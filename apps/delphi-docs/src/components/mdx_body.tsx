/**
 * @fileoverview Renders one MDX page with the shared prose components plus
 * this app's own.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MdxBody as SharedMdxBody, PROSE_COMPONENTS} from 'ocular-components';
import type {MdxLoader} from 'ocular-components';

import {CiteDelphi} from './cite_delphi';
import {PaperList} from './paper_list';

const MDX_COMPONENTS = {...PROSE_COMPONENTS, CiteDelphi, PaperList};

/** Props of MdxBody. */
export interface MdxBodyProps {
  load: MdxLoader;
}

/** Renders a lazily loaded docs page. */
export function MdxBody({load}: MdxBodyProps) {
  return <SharedMdxBody load={load} components={MDX_COMPONENTS} />;
}
