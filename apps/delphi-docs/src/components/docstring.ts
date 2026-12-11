/**
 * @fileoverview Parses the reStructuredText subset delphi.ai's docstrings
 * use into blocks: paragraphs, "- " lists, and literal blocks ("Usage::" or
 * ".. code-block::" followed by an indented block).
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** A block of a docstring. */
export type DocBlock =
  | {readonly kind: 'paragraph'; readonly text: string}
  | {readonly kind: 'list'; readonly items: readonly string[]}
  | {readonly kind: 'code'; readonly code: string};

const DIRECTIVE = /^\.\.\s+(?:code-block|code|sourcecode)::/;

function indentOf(line: string): number {
  return line.length - line.trimStart().length;
}

/** Removes the indent every non-blank line shares. */
function dedent(lines: readonly string[]): string[] {
  const indents = lines.filter(line => line.trim()).map(indentOf);
  const common = indents.length > 0 ? Math.min(...indents) : 0;
  return lines.map(line => line.slice(common));
}

/** Returns a paragraph's lines as text or a list. */
function prose(lines: readonly string[]): DocBlock {
  const text = lines.map(line => line.trim()).join(' ');
  if (!text.startsWith('- ')) return {kind: 'paragraph', text};
  const items = text.split(/\s(?=- )/).map(item => item.replace(/^- /, ''));
  return {kind: 'list', items};
}

/**
 * Returns a paragraph that introduces a literal block without its "::":
 * "Usage::" reads "Usage:", "For example ::" reads "For example".
 */
function introduction(text: string): string {
  return text.replace(/\s+::$/, '').replace(/::$/, ':');
}

/** Parses a docstring into paragraphs, lists and code. */
export function parseDocstring(docstring: string): DocBlock[] {
  const lines = docstring.replace(/\r\n?/g, '\n').split('\n');
  const blocks: DocBlock[] = [];
  let i = 0;
  // Whether the next indented block is literal: after "::" or a directive.
  let literalNext = false;
  while (i < lines.length) {
    if (!lines[i].trim()) {
      i++;
      continue;
    }
    if (literalNext && indentOf(lines[i]) > 0) {
      const start = i;
      while (i < lines.length && (!lines[i].trim() || indentOf(lines[i]) > 0)) {
        i++;
      }
      const code = dedent(lines.slice(start, i)).join('\n').trim();
      blocks.push({kind: 'code', code});
      literalNext = false;
      continue;
    }
    literalNext = false;
    if (DIRECTIVE.test(lines[i].trim())) {
      literalNext = true;
      i++;
      continue;
    }
    const start = i;
    while (i < lines.length && lines[i].trim()) i++;
    const block = prose(lines.slice(start, i));
    if (block.kind === 'paragraph' && block.text.endsWith('::')) {
      literalNext = true;
      const text = introduction(block.text);
      if (text) blocks.push({kind: 'paragraph', text});
    } else {
      blocks.push(block);
    }
  }
  return blocks;
}

/** An inline run: plain text, or a literal. */
export interface InlinePart {
  readonly code: boolean;
  readonly text: string;
}

/**
 * Splits a line into text and literals: ``literal``, `interpreted`, and
 * roles such as :class:`Name`, whose target is shown without a leading "~".
 */
export function inlineParts(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  const pattern = /``(.+?)``|(?::[\w:]+:)?`([^`]+)`/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const at = match.index;
    if (at > last) parts.push({code: false, text: text.slice(last, at)});
    const literal = match[1] ?? match[2].replace(/^~/, '');
    parts.push({code: true, text: literal});
    last = at + match[0].length;
  }
  if (last < text.length) parts.push({code: false, text: text.slice(last)});
  return parts;
}
