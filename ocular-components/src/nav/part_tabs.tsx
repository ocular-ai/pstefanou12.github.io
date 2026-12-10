/**
 * @fileoverview The navbar's tabs, one per part of the docs. A part of
 * several sections opens a menu of them on hover or keyboard focus.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useRef, useState} from 'react';
import type {FocusEvent, KeyboardEvent} from 'react';
import {Link} from 'react-router-dom';

import {useCurrentSlug} from '../hooks/use_current_slug';
import {firstPageOf, partOf} from './nav_tree';
import type {NavPart, NavTree} from './nav_tree';

/** How long a menu stays open after the pointer leaves it. */
const CLOSE_DELAY_MS = 200;

/** Props of PartTabs. */
export interface PartTabsProps {
  tree: NavTree;
}

/** Where an open menu sits: below its tab, in viewport pixels. */
interface MenuAnchor {
  readonly partId: string;
  readonly left: number;
}

interface PartTabProps {
  part: NavPart;
  active: boolean;
  /** The menu's left edge when it is open, else undefined. */
  menuLeft: number | undefined;
  onOpen: (partId: string, left: number) => void;
  onClose: () => void;
  /** The pointer left the tab and its menu: close soon. */
  onLeave: () => void;
}

function PartTab({
  part,
  active,
  menuLeft,
  onOpen,
  onClose,
  onLeave,
}: PartTabProps) {
  // A part lists its sections when the sidebar names them: Distributions'
  // one Truncated section included.
  const titled = part.titleSections ?? part.sections.length > 1;
  const sections = titled ? part.sections : [];
  const menuId = `part-menu-${part.id}`;
  const open = menuLeft !== undefined && sections.length > 0;

  // Set by Escape, so focus returning to the tab does not reopen the menu.
  const dismissed = useRef(false);

  function show(target: HTMLElement) {
    if (sections.length === 0 || dismissed.current) return;
    onOpen(part.id, target.getBoundingClientRect().left);
  }

  function hideOnLeave(event: FocusEvent<HTMLDivElement>) {
    // Focus moving into the menu keeps it open.
    if (event.currentTarget.contains(event.relatedTarget)) return;
    dismissed.current = false;
    onClose();
  }

  function hideOnEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'Escape' || !open) return;
    dismissed.current = true;
    onClose();
    event.currentTarget.querySelector<HTMLAnchorElement>('.part-tab')?.focus();
  }

  return (
    <div
      className="part-tab-wrap"
      onMouseEnter={event => {
        show(event.currentTarget);
      }}
      onMouseLeave={() => {
        dismissed.current = false;
        onLeave();
      }}
      onFocus={event => {
        show(event.currentTarget);
      }}
      onBlur={hideOnLeave}
      onKeyDown={hideOnEscape}
    >
      <Link
        to={firstPageOf(part)}
        className={`part-tab${active ? ' active' : ''}`}
        aria-current={active ? 'page' : undefined}
        aria-controls={sections.length > 0 ? menuId : undefined}
        aria-expanded={sections.length > 0 ? open : undefined}
      >
        {part.title}
      </Link>
      {open && (
        // Fixed, so the tab strip's horizontal scroll does not clip it.
        <div
          id={menuId}
          className="part-menu"
          style={{left: menuLeft}}
          aria-label={`${part.title} sections`}
          role="group"
        >
          {sections.map(section => (
            <Link
              key={section.id}
              to={`/${section.pages[0].slug}`}
              className="part-menu-link"
              onClick={onClose}
            >
              {section.title}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

/** A tab per part, linking to its first page; the current part is marked. */
export function PartTabs({tree}: PartTabsProps) {
  const active = partOf(tree, useCurrentSlug())?.id;
  const [menu, setMenu] = useState<MenuAnchor | undefined>();
  // Closing waits a moment, so a pointer cutting the corner from a tab to
  // its menu does not close it on the way.
  const closing = useRef<ReturnType<typeof setTimeout>>();
  useEffect(() => () => clearTimeout(closing.current), []);
  return (
    <nav className="part-tabs" aria-label="Parts of the docs">
      {tree.parts.map(part => (
        <PartTab
          key={part.id}
          part={part}
          active={part.id === active}
          menuLeft={menu?.partId === part.id ? menu.left : undefined}
          onOpen={(partId, left) => {
            clearTimeout(closing.current);
            setMenu({partId, left});
          }}
          onClose={() => {
            clearTimeout(closing.current);
            setMenu(undefined);
          }}
          onLeave={() => {
            clearTimeout(closing.current);
            closing.current = setTimeout(() => {
              setMenu(undefined);
            }, CLOSE_DELAY_MS);
          }}
        />
      ))}
    </nav>
  );
}
