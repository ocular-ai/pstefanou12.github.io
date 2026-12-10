/**
 * @fileoverview The homepage's links: projects, papers and talks.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** A link; one leaving the site opens in a new tab. */
export interface LinkTarget {
  readonly label: string;
  readonly href: string;
  readonly external: boolean;
}

/** A line of the Links section: one link, or a name with several. */
export type LinkEntry =
  | {readonly kind: 'link'; readonly link: LinkTarget}
  | {
      readonly kind: 'group';
      readonly name: string;
      readonly links: readonly LinkTarget[];
    };

function external(label: string, href: string): LinkTarget {
  return {label, href, external: true};
}

/** The Links section, in order. */
export const LINKS: readonly LinkEntry[] = [
  {kind: 'link', link: {label: 'hardcore.MMA', href: 'mma/', external: false}},
  {
    kind: 'group',
    name: 'delphi.ai',
    links: [
      {label: 'Docs', href: 'delphi/', external: false},
      external('GitHub', 'https://github.com/ocular-ai/delphi.ai'),
    ],
  },
  {
    kind: 'link',
    link: external(
      'Efficient Truncated Regression with Unknown Noise Variance (NeurIPS 2021)',
      'https://arxiv.org/abs/2208.12042',
    ),
  },
  {
    kind: 'link',
    link: external(
      'Confluent Current 2024 Talk',
      'https://youtu.be/q7zA-whlDYk?si=NpZXzqanE4vTLrGg',
    ),
  },
  {
    kind: 'link',
    link: external(
      'Temporal Replay 2023 Talk',
      'https://youtu.be/aF4SHzsxgSc?si=R_ReGuBDT5IEm7ls',
    ),
  },
];
