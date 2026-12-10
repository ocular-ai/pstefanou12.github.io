/**
 * @fileoverview Python docstring text as React: paragraphs, "- " lists,
 * literal blocks as code blocks, and ``literals`` and :roles:`x` as code.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {CodeBlock} from 'ocular-components';

import {inlineParts, parseDocstring} from './docstring';

/** Props of Inline and Doc. */
export interface DocProps {
  text: string;
}

/** Renders one line of docstring text, with its literals as code. */
export function Inline({text}: DocProps) {
  return (
    <>
      {inlineParts(text).map((part, i) =>
        part.code ? (
          <code key={i}>{part.text}</code>
        ) : (
          <span key={i}>{part.text}</span>
        ),
      )}
    </>
  );
}

/** Renders a docstring's paragraphs, lists and literal blocks. */
export function Doc({text}: DocProps) {
  return (
    <>
      {parseDocstring(text).map((block, i) => {
        switch (block.kind) {
          case 'paragraph':
            return (
              <p key={i}>
                <Inline text={block.text} />
              </p>
            );
          case 'list':
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case 'code':
            return (
              <CodeBlock key={i}>
                <code className="language-python">{block.code}</code>
              </CodeBlock>
            );
        }
      })}
    </>
  );
}
