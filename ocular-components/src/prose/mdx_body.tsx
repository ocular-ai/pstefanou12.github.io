/**
 * @fileoverview Loads one MDX page on demand and renders it with the given
 * components.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MDXProvider} from '@mdx-js/react';
import type {MDXComponents} from 'mdx/types';
import {useEffect, useState} from 'react';
import type {ComponentType} from 'react';

/** What importing an MDX file yields. */
export interface MdxModule {
  default: ComponentType;
}

/** Imports one MDX page on demand, e.g. from `import.meta.glob`. */
export type MdxLoader = () => Promise<MdxModule>;

/** Props of MdxBody. */
export interface MdxBodyProps {
  load: MdxLoader;
  /** Element overrides and named components, e.g. PROSE_COMPONENTS. */
  components: MDXComponents;
}

/** Renders a lazily loaded MDX page, or why it could not load. */
export function MdxBody({load, components}: MdxBodyProps) {
  const [body, setBody] = useState<ComponentType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    load().then(
      module => {
        // A function updater would be called, not stored, so wrap it.
        if (live) setBody(() => module.default);
      },
      (e: unknown) => {
        if (live) setError(String(e));
      },
    );
    return () => {
      live = false;
    };
  }, [load]);

  if (error) {
    return (
      <p className="callout callout-warning">
        Could not load this page: {error}
      </p>
    );
  }
  if (!body) return <div className="loading" aria-busy="true" />;
  const Body = body;
  return (
    <MDXProvider components={components}>
      <Body />
    </MDXProvider>
  );
}
