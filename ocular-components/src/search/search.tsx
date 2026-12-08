/**
 * @fileoverview The docs' navbar search over every page of a NavTree.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useMemo} from 'react';

import type {NavTree} from '../nav/nav_tree';
import {SearchBox} from './search_box';
import {buildSearchIndex} from './search_index';

/** Props of Search. */
export interface SearchProps {
  tree: NavTree;
}

/** A search box whose results list pages by title, slug and keywords. */
export function Search({tree}: SearchProps) {
  const entries = useMemo(() => buildSearchIndex(tree), [tree]);
  return <SearchBox entries={entries} label="Search the docs" />;
}
