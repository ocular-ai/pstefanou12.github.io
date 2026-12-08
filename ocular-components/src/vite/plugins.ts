/**
 * @fileoverview Vite plugins every app on the site builds with: the shared
 * MDX pipeline, and the inline script that applies the stored theme before
 * the first paint. Imported from `ocular-components/vite` by vite.config.ts.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import mdx from '@mdx-js/rollup';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import type {Plugin} from 'vite';

import {themeBootScript} from '../theme/theme_storage';

/**
 * MDX with GitHub-flavored Markdown, KaTeX math and heading ids (which the
 * section links use). It runs before @vitejs/plugin-react, which must then
 * include `.mdx` files.
 */
export function mdxPlugin(): Plugin {
  return {
    enforce: 'pre',
    ...mdx({
      providerImportSource: '@mdx-js/react',
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [rehypeSlug, rehypeKatex],
    }),
  };
}

/** Inlines themeBootScript() at the top of every built page's <head>. */
export function themeBootPlugin(): Plugin {
  return {
    name: 'ocular-theme-boot',
    transformIndexHtml() {
      return [
        {tag: 'script', children: themeBootScript(), injectTo: 'head-prepend'},
      ];
    },
  };
}
