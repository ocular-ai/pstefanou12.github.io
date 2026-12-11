/**
 * @fileoverview A paper cited in prose: authors (year). Title. Venue., its
 * title linking to it, and its BibTeX entry to copy when it has one.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {CodeBlock} from './code_block';

/** A paper as a page cites it. */
export interface Paper {
  readonly authors: string;
  readonly title: string;
  readonly venue: string;
  readonly year: number;
  readonly url: string;
  /** Its BibTeX entry, when known. */
  readonly bibtex?: string;
}

/** Props of Citation and PaperBibtex. */
export interface CitationProps {
  paper: Paper;
}

/** One paper, its title linking to it: authors (year). Title. Venue. */
export function Citation({paper}: CitationProps) {
  return (
    <span className="citation">
      {paper.authors} ({paper.year}).{' '}
      <a href={paper.url} target="_blank" rel="noopener noreferrer">
        <cite>{paper.title}</cite>
      </a>
      . {paper.venue}.
    </span>
  );
}

/** A paper's BibTeX entry, collapsed, with a copy button; none without one. */
export function PaperBibtex({paper}: CitationProps) {
  if (!paper.bibtex) return null;
  return (
    <details className="paper-bibtex">
      <summary>BibTeX</summary>
      <CodeBlock>
        <code className="language-bibtex">{paper.bibtex}</code>
      </CodeBlock>
    </details>
  );
}
