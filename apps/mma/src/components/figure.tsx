/**
 * @fileoverview An image floated beside the prose of an event page.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** Props of Figure. */
export interface FigureProps {
  /** The file name in public/img/. */
  src: string;
  alt: string;
  /** Which side the prose wraps around; on phones it spans the column. */
  float?: 'left' | 'right';
  /** The width on wide screens, in pixels. */
  width?: number;
}

/** An image from public/img/, floated beside the text. */
export function Figure({src, alt, float = 'right', width = 300}: FigureProps) {
  return (
    <img
      className={`figure figure-${float}`}
      src={`img/${src}`}
      alt={alt}
      style={{width}}
      loading="lazy"
    />
  );
}
