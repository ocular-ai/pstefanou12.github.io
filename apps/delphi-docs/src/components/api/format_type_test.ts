/**
 * @fileoverview Tests for printing Python annotations in typing style.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 * @vitest-environment node
 */

import {describe, expect, it} from 'vitest';

import {formatType} from './format_type';

describe('formatType', () => {
  it('prints X | None as Optional[X]', () => {
    expect(formatType('dict | None')).toBe('Optional[dict]');
    expect(formatType('None | int')).toBe('Optional[int]');
  });

  it('prints unions as Union, optional ones inside Optional', () => {
    expect(formatType('Tensor | float')).toBe('Union[Tensor, float]');
    expect(formatType('float | Tensor | None')).toBe(
      'Optional[Union[float, Tensor]]',
    );
  });

  it('formats inside generics, leaving literals alone', () => {
    expect(formatType('tuple[Tensor | None, Tensor | None]')).toBe(
      'tuple[Optional[Tensor], Optional[Tensor]]',
    );
    expect(formatType("Literal['a|b'] | None")).toBe(
      "Optional[Literal['a|b']]",
    );
  });

  it("drops pydantic's Annotated metadata", () => {
    const bound =
      'Annotated[float, FieldInfo(annotation=None, required=True, metadata=[Ge(ge=0.0), Le(le=1.0)])]';
    expect(formatType(`tuple[${bound}, ${bound}]`)).toBe('tuple[float, float]');
  });

  it('leaves plain names as they are', () => {
    expect(formatType('int')).toBe('int');
    expect(formatType('Callable')).toBe('Callable');
  });
});
