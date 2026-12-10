/**
 * @fileoverview The landing page, laid out as PyTorch's docs index: what
 * delphi.ai is, then each part of the docs as a plain list of its sections
 * or pages.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {firstPageOf} from 'ocular-components';
import {Link} from 'react-router-dom';

import {MANIFEST} from '../api';
import {GITHUB, PARTS} from '../content/registry';
import type {Part} from '../content/registry';

interface PartListProps {
  part: Part;
}

// A part and, under it, its sections, or its pages when it has one section.
function PartList({part}: PartListProps) {
  const titled = part.titleSections ?? part.sections.length > 1;
  const children = titled
    ? part.sections.map(section => ({
        key: section.id,
        to: `/${section.pages[0].slug}`,
        title: section.title,
      }))
    : part.sections.flatMap(section =>
        section.pages.map(page => ({
          key: page.slug,
          to: `/${page.slug}`,
          title: page.title,
        })),
      );
  return (
    <li>
      <Link className="toctree-part" to={firstPageOf(part)}>
        {part.title}
      </Link>
      <ul>
        {children.map(child => (
          <li key={child.key}>
            <Link to={child.to}>{child.title}</Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

/** Renders the landing page. */
export function Home() {
  return (
    <article className="page prose home">
      <h1>delphi.ai documentation</h1>
      <p>
        delphi.ai is a PyTorch library for statistics and machine learning from
        incomplete data, such as truncated samples, built around one trainer
        that fits every model.
      </p>
      <p>
        These docs are for version <code>{MANIFEST.version}</code>. Source and
        issues are on{' '}
        <a href={GITHUB} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        .
      </p>
      <ul className="toctree">
        {PARTS.map(part => (
          <PartList key={part.id} part={part} />
        ))}
      </ul>
    </article>
  );
}
