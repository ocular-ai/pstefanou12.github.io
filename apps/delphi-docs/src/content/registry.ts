/**
 * @fileoverview The docs' navigation. Guides are listed here; everything
 * else derives from the delphi.ai manifest: a package part's sections are
 * its packages that hold classes, and their pages are those classes.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {allPages} from 'ocular-components';
import type {NavPage, NavPart, NavSection, NavTree} from 'ocular-components';

import {MANIFEST, classDoc, classEntries, packageDoc} from '../api';
import type {ClassDoc} from '../api';

/** A page of prose, rendered from content/guides/<slug>.mdx. */
export interface GuideEntry extends NavPage {
  readonly kind: 'guide';
  readonly summary: string;
}

/** A class's page, rendered from its manifest record and optional MDX. */
export interface ClassEntry extends NavPage {
  readonly kind: 'class';
  /** Key into the manifest's classes: module.Class. */
  readonly key: string;
  readonly className: string;
  readonly summary: string;
}

/** A section's first page: its package's docstring and its classes. */
export interface PackageEntry extends NavPage {
  readonly kind: 'package';
  /** Key into the manifest's packages. */
  readonly package: string;
  readonly summary: string;
}

/** Any page in the docs. */
export type Entry = GuideEntry | ClassEntry | PackageEntry;

/** A group of pages in the sidebar. */
export type Section = NavSection<Entry>;

/** A tab of the navbar, with the one line its landing-page card shows. */
export interface Part extends NavPart<Entry> {
  readonly summary: string;
}

/** A part of hand-written guides. */
interface GuidePartSpec {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly guides: readonly GuideEntry[];
}

/** A part documenting a delphi package, e.g. "delphi.stats". */
interface PackagePartSpec {
  readonly package: string;
  /** Guides that open the part, in a section of their own. */
  readonly guides?: GuideSectionSpec;
}

/** A section of guides at the head of a package part. */
interface GuideSectionSpec {
  readonly id: string;
  readonly title: string;
  readonly guides: readonly GuideEntry[];
}

/** A part of hand-picked sections: guides, and classes by key. */
interface CuratedPartSpec {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly sections: ReadonlyArray<{
    readonly id: string;
    readonly title: string;
    readonly guides?: readonly GuideEntry[];
    /** Manifest keys (module.Class) of the section's class pages. */
    readonly classes?: readonly string[];
  }>;
}

type PartSpec = GuidePartSpec | PackagePartSpec | CuratedPartSpec;

/** The delphi.ai repository. */
export const GITHUB = MANIFEST.repository;
/** Where this site's MDX lives, for "Edit on GitHub" links. */
export const SITE_SOURCE =
  'https://github.com/ocular-ai/pstefanou12.github.io/edit/main/apps/delphi-docs/src/content';

/**
 * Package names whose sections come first in a part, in this order; the
 * rest follow alphabetically. Truncated is the library's first area.
 */
const SECTIONS_FIRST: readonly string[] = ['truncated'];

/** Package titles the manifest gets wrong, by package name. */
const PACKAGE_TITLES: Readonly<Record<string, string>> = {
  'delphi.pu_learning': 'PU learning',
};

/** Class titles that splitting the class name gets wrong, by class name. */
const CLASS_TITLES: Readonly<Record<string, string>> = {
  L1Regression: 'L1 Regression',
  TruncatedLQR: 'Truncated LQR',
};

/**
 * Classes the manifest lists as concrete that are bases for other models,
 * not models to fit; they are listed after the models.
 */
const INTERMEDIATE_BASES: ReadonlySet<string> = new Set([
  'LinearModel',
  'TruncatedBinaryRegression',
]);
function guide(slug: string, title: string, summary: string): GuideEntry {
  return {kind: 'guide', slug, title, summary};
}

/** The navbar's tabs, in order. */
const PART_SPECS: readonly PartSpec[] = [
  {
    id: 'start',
    title: 'Get started',
    summary: 'Install delphi.ai, fit a first model, and learn how fits work.',
    guides: [
      guide(
        'installation',
        'Installation',
        'Install delphi.ai from PyPI or source.',
      ),
      guide(
        'quickstart',
        'Quickstart',
        'Write a model, train it with the trainer, and read its estimates.',
      ),
      guide(
        'training-and-estimates',
        'Training and estimates',
        'Hyperparameters, the Fisher schedule, estimates, summaries and logs.',
      ),
    ],
  },
  {
    id: 'concepts',
    title: 'Concepts',
    summary: 'What delphi.ai corrects for: truncated, and soon censored, data.',
    guides: [
      guide(
        'concepts',
        'Overview',
        'The kinds of incomplete data delphi.ai models, and where each lives.',
      ),
      guide(
        'truncation',
        'Truncation',
        'Truncated samples, the truncation set phi, and the survival mass alpha.',
      ),
    ],
  },
  {package: 'delphi.distributions'},
  {package: 'delphi.stats'},
  {package: 'delphi.transformations'},
  {package: 'delphi.learning'},
  {
    package: 'delphi.pu_learning',
    guides: {
      id: 'pu-learning-guides',
      title: 'Guides',
      guides: [
        guide(
          'learning-the-truncation-set',
          'Learning the truncation set',
          'Fit a model when phi is unknown: learn the set from the sample.',
        ),
      ],
    },
  },
  {package: 'delphi.torchnomials'},
  {
    id: 'core',
    title: 'Core',
    summary: 'The trainer that fits every model, and the truncation sets.',
    sections: [
      {
        id: 'core-training',
        title: 'Training',
        guides: [
          guide(
            'models',
            'Writing a model',
            'What a DelphiModel supplies to the trainer.',
          ),
        ],
        classes: ['delphi.trainer.Trainer'],
      },
      {
        id: 'core-sets',
        title: 'Truncation sets',
        classes: [
          'delphi.oracle.Oracle',
          'delphi.oracle.Identity',
          'delphi.oracle.Intersection',
          'delphi.oracle.PolynomialThreshold',
          'delphi.oracle.RecoveredSet',
        ],
      },
    ],
  },
  {
    id: 'notes',
    title: 'Developer notes',
    summary: 'Add a model, and the tooling every change goes through.',
    guides: [
      guide(
        'adding-a-model',
        'Adding a model',
        'What a new model needs, the code style, and how it is reviewed.',
      ),
      guide(
        'tooling',
        'Tooling',
        'The just recipes, and the tools behind them: ruff, pylint, mypy, pytest.',
      ),
    ],
  },
  {
    id: 'citing',
    title: 'Citing',
    summary: 'Cite delphi.ai, and the papers its models implement.',
    guides: [
      guide(
        'citing',
        'Citing',
        'Cite delphi.ai, and the papers its models implement.',
      ),
    ],
  },
];

/** Returns a CamelCase name as a URL slug: TruncatedLQR → truncated-lqr. */
export function kebab(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase();
}

/** Returns the slug of a package's page: delphi.stats.truncated → stats-truncated. */
export function packageSlug(name: string): string {
  return name.replace(/^delphi\./, '').replace(/[._]/g, '-');
}

/**
 * Returns a class's page title: its name split into words, e.g.
 * TruncatedBeta → Truncated Beta.
 */
export function classTitle(doc: ClassDoc): string {
  const override = CLASS_TITLES[doc.name];
  if (override) return override;
  // The manifest's title drops the "Truncated" prefix; keep it.
  return doc.name.startsWith('Truncated') && !doc.title.startsWith('Truncated')
    ? `Truncated ${doc.title}`
    : doc.title;
}

function classEntry(key: string, doc: ClassDoc): ClassEntry {
  return {
    kind: 'class',
    slug: kebab(doc.name),
    title: classTitle(doc),
    summary: doc.summary,
    key,
    className: doc.name,
    keywords: [doc.name],
  };
}

function byTitle(a: ClassEntry, b: ClassEntry): number {
  return a.title.localeCompare(b.title, 'en', {sensitivity: 'base'});
}

/** Whether a class is a base other models build on, not one to fit. */
export function isBase(doc: ClassDoc): boolean {
  return doc.abstract || INTERMEDIATE_BASES.has(doc.name);
}

// A package's classes: models by title, then the bases they build on.
function classPages(name: string): ClassEntry[] {
  const docs = classEntries().filter(([, doc]) => doc.package === name);
  const concrete = docs.filter(([, doc]) => !isBase(doc));
  const abstract = docs.filter(([, doc]) => isBase(doc));
  return [
    ...concrete.map(([key, doc]) => classEntry(key, doc)).sort(byTitle),
    ...abstract.map(([key, doc]) => classEntry(key, doc)).sort(byTitle),
  ];
}

function sectionRank(name: string): number {
  const rank = SECTIONS_FIRST.indexOf(name.split('.').pop() ?? '');
  return rank === -1 ? SECTIONS_FIRST.length : rank;
}

function packagePart({package: name, guides}: PackagePartSpec): Part {
  const part = packageDoc(name);
  if (!part) throw new Error(`${name} is not in the manifest`);
  // Subpackages first, then classes defined in the part's package itself.
  const names = Object.keys(MANIFEST.packages)
    .filter(other => other.startsWith(`${name}.`))
    .sort((a, b) => sectionRank(a) - sectionRank(b) || a.localeCompare(b));
  const sections = [...names, name].flatMap((sectionName): Section[] => {
    const pages = classPages(sectionName);
    const section = packageDoc(sectionName);
    if (pages.length === 0 || !section) return [];
    // The part's own classes are shared by its subpackages' sections.
    const title =
      sectionName === name && names.length > 0 ? 'Shared' : section.title;
    const intro: PackageEntry = {
      kind: 'package',
      slug: packageSlug(sectionName),
      title: 'Overview',
      summary: section.summary,
      package: sectionName,
      keywords: [sectionName],
    };
    return [{id: intro.slug, title, pages: [intro, ...pages]}];
  });
  const lead: Section[] = guides
    ? [{id: guides.id, title: guides.title, pages: [...guides.guides]}]
    : [];
  return {
    id: packageSlug(name),
    title: PACKAGE_TITLES[name] ?? part.title,
    summary: part.summary,
    // Subpackages such as Truncated (and later Censored) are named even
    // when there is one, so a part's sections read the same everywhere.
    titleSections: names.length > 0 || lead.length > 0,
    sections: [...lead, ...sections],
  };
}

function curatedPart(spec: CuratedPartSpec): Part {
  return {
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    titleSections: true,
    sections: spec.sections.map(section => ({
      id: section.id,
      title: section.title,
      pages: [
        ...(section.guides ?? []),
        ...(section.classes ?? []).map(key => {
          const doc = classDoc(key);
          if (!doc) throw new Error(`${key} is not in the manifest`);
          return classEntry(key, doc);
        }),
      ],
    })),
  };
}

function guidePart(spec: GuidePartSpec): Part {
  return {
    id: spec.id,
    title: spec.title,
    summary: spec.summary,
    sections: [{id: spec.id, title: spec.title, pages: [...spec.guides]}],
  };
}

/** The navbar's tabs, in order. */
export const PARTS: readonly Part[] = PART_SPECS.map(spec => {
  if ('package' in spec) return packagePart(spec);
  if ('sections' in spec) return curatedPart(spec);
  return guidePart(spec);
});

/** The whole navigation. */
export const NAV: NavTree<Entry> = {parts: PARTS};

/** Every page, in navigation order. */
export const PAGES: readonly Entry[] = allPages(NAV);

/** Every class page, in navigation order. */
export const CLASS_PAGES: readonly ClassEntry[] = PAGES.filter(
  (page): page is ClassEntry => page.kind === 'class',
);

/** Returns the page of a class by its name, if it has one. */
export function classPage(name: string): ClassEntry | undefined {
  return CLASS_PAGES.find(page => page.className === name);
}
