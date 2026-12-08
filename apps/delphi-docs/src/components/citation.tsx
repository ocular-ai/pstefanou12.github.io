/**
 * @fileoverview One paper, its title linking to it: authors (year). Title. Venue.
 * Its BibTeX entry, to copy, when the manifest has one.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {CodeBlock} from 'pat-components';

import type {Reference} from '../api';

/** Props of Citation. */
export interface CitationProps {
  paper: Reference;
}

/** One reference, its title linking to the paper: authors (year). Title. Venue. */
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

/**
 * A reference whose manifest may carry its BibTeX entry: manifests from
 * before delphi.ai#86 do not. Omit keeps it compiling against both.
 */
export type CitablePaper = Omit<Reference, 'bibtex' | 'doi'> & {
  readonly bibtex?: string;
};

/** Props of PaperBibtex. */
export interface PaperBibtexProps {
  paper: CitablePaper;
}

/** A paper's BibTeX entry, collapsed, with a copy button; none without one. */
export function PaperBibtex({paper}: PaperBibtexProps) {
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
