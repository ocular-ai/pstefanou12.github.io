/**
 * @fileoverview The sidebar: the current part's sections, collapsible; every
 * part on a page outside the tree, and in the mobile drawer.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useRef, useState} from 'react';
import type {RefObject} from 'react';
import {NavLink} from 'react-router-dom';

import {useCurrentSlug} from '../hooks/use_current_slug';
import {useStoredState} from '../hooks/use_stored_state';
import {SidebarIcon} from '../site/icons';
import type {Brand} from '../site/site_header';
import {partOf} from './nav_tree';
import type {NavPart, NavSection, NavTree} from './nav_tree';

/** The localStorage key of whether the sidebar is collapsed. */
export const SIDEBAR_STORAGE_KEY = 'ocular-sidebar';

/** Whether the sidebar shows its navigation or only a rail. */
export type SidebarState = 'expanded' | 'collapsed';

function isSidebarState(value: unknown): value is SidebarState {
  return value === 'expanded' || value === 'collapsed';
}

function expanded(): SidebarState {
  return 'expanded';
}

/** Returns whether the sidebar is collapsed, remembered per browser. */
export function useSidebarState(): [
  SidebarState,
  (next: SidebarState) => void,
] {
  return useStoredState(SIDEBAR_STORAGE_KEY, isSidebarState, expanded);
}

/** Props of Sidebar. */
export interface SidebarProps {
  tree: NavTree;
  /** Whether the mobile drawer is open, which also lists every part. */
  open: boolean;
  /** Named at the sidebar's head, and its logo shown on the rail. */
  brand?: Brand;
  /** Whether the sidebar is collapsed to a rail; the drawer never is. */
  state?: SidebarState;
  onStateChange?: (next: SidebarState) => void;
}

interface SectionProps {
  section: NavSection;
  /** Shows the section's heading. */
  titled: boolean;
  slug: string;
  activeRef: RefObject<HTMLAnchorElement>;
}

function SidebarSection({section, titled, slug, activeRef}: SectionProps) {
  const [open, setOpen] = useState(true);
  const links = (
    <ul>
      {section.pages.map(page => (
        <li key={page.slug}>
          <NavLink
            to={`/${page.slug}`}
            ref={page.slug === slug ? activeRef : undefined}
            className={({isActive}) => `toc-link${isActive ? ' active' : ''}`}
          >
            {page.title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
  if (!titled) return links;
  return (
    <div className="toc-section">
      <button
        className="toc-heading"
        aria-expanded={open}
        onClick={() => {
          setOpen(current => !current);
        }}
      >
        <svg
          className="chevron"
          width="10"
          height="10"
          viewBox="0 0 10 10"
          aria-hidden="true"
        >
          <path
            d="M3 2l4 3-4 3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
        {section.title}
        <span className="badge">{section.pages.length}</span>
      </button>
      {open && links}
    </div>
  );
}

interface PartProps {
  part: NavPart;
  slug: string;
  activeRef: RefObject<HTMLAnchorElement>;
}

function SidebarPart({part, slug, activeRef}: PartProps) {
  const titled = part.titleSections ?? part.sections.length > 1;
  return (
    <div className="toc-part">
      <p className="toc-part-title">{part.title}</p>
      {part.sections.map(section => (
        <SidebarSection
          key={section.id}
          section={section}
          titled={titled}
          slug={slug}
          activeRef={activeRef}
        />
      ))}
    </div>
  );
}

interface RailProps {
  brand?: Brand;
  onExpand: () => void;
}

// The collapsed sidebar: the brand's logo, which expands it.
function SidebarRail({brand, onExpand}: RailProps) {
  return (
    <aside className="sidebar rail" aria-label="Navigation">
      <button
        className="rail-button"
        aria-label="Expand navigation"
        aria-expanded={false}
        title="Expand navigation"
        onClick={onExpand}
      >
        {brand?.logoSrc ? (
          <img className="rail-logo" src={brand.logoSrc} alt="" />
        ) : brand?.mark ? (
          <span className="brand-mark">{brand.mark}</span>
        ) : (
          <SidebarIcon />
        )}
      </button>
    </aside>
  );
}

/** The navigation down the left of the page, collapsible to a rail. */
export function Sidebar({
  tree,
  open,
  brand,
  state = 'expanded',
  onStateChange,
}: SidebarProps) {
  const slug = useCurrentSlug();
  const activeRef = useRef<HTMLAnchorElement>(null);
  const current = partOf(tree, slug);
  // The drawer stands in for the hidden navbar tabs, so it lists every part.
  const parts = current && !open ? [current] : tree.parts;

  useEffect(() => {
    activeRef.current?.scrollIntoView({block: 'nearest'});
  }, [slug]);

  if (state === 'collapsed' && !open && onStateChange) {
    return (
      <SidebarRail
        brand={brand}
        onExpand={() => {
          onStateChange('expanded');
        }}
      />
    );
  }

  return (
    <aside className={`sidebar${open ? ' open' : ''}`} aria-label="Navigation">
      {onStateChange && (
        <div className="sidebar-head">
          <span className="sidebar-title">{brand?.name}</span>
          <button
            className="icon-button"
            aria-label="Collapse navigation"
            aria-expanded={true}
            title="Collapse navigation"
            onClick={() => {
              onStateChange('collapsed');
            }}
          >
            <SidebarIcon />
          </button>
        </div>
      )}
      <nav>
        {parts.map(part => (
          <SidebarPart
            key={part.id}
            part={part}
            slug={slug}
            activeRef={activeRef}
          />
        ))}
      </nav>
    </aside>
  );
}
