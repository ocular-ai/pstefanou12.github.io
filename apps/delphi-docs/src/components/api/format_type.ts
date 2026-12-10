/**
 * @fileoverview Python annotations as the docs print them: in typing style,
 * Optional[X] and Union[X, Y] rather than X | None and X | Y, and with
 * pydantic's Annotated metadata dropped.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

const OPENERS: Readonly<Record<string, string>> = {'[': ']', '(': ')'};
const CLOSERS: ReadonlySet<string> = new Set([']', ')']);

/** Splits `text` on `separator` outside brackets, parentheses and quotes. */
function splitTopLevel(text: string, separator: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let quote: string | undefined;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (quote) {
      if (char === quote) quote = undefined;
    } else if (char === "'" || char === '"') {
      quote = char;
    } else if (char in OPENERS) {
      depth++;
    } else if (CLOSERS.has(char)) {
      depth--;
    } else if (char === separator && depth === 0) {
      parts.push(text.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(text.slice(start));
  return parts.map(part => part.trim());
}

/** Returns a Python annotation as the docs print it, e.g. Optional[dict]. */
export function formatType(annotation: string): string {
  const text = annotation.trim();
  const members = splitTopLevel(text, '|');
  if (members.length > 1) {
    const formatted = members.map(formatType);
    const present = formatted.filter(member => member !== 'None');
    const union =
      present.length === 1 ? present[0] : `Union[${present.join(', ')}]`;
    return present.length < formatted.length ? `Optional[${union}]` : union;
  }
  const generic = /^([\w.]+)\[(.*)\]$/s.exec(text);
  if (!generic) return text;
  const [, name, inside] = generic;
  const args = splitTopLevel(inside, ',');
  // Annotated[T, FieldInfo(...)] carries validation, not the type.
  if (name === 'Annotated') return formatType(args[0]);
  return `${name}[${args.map(formatType).join(', ')}]`;
}
