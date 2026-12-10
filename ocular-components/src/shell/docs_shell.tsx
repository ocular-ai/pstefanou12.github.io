/**
 * @fileoverview The docs shell: navbar (brand, part tabs, search, repository,
 * theme), sidebar, the routed page, and "On this page".
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useState} from 'react';
import {Outlet} from 'react-router-dom';

import {useCurrentSlug} from '../hooks/use_current_slug';
import {useScrollToSection} from '../hooks/use_scroll_to_section';
import {PartTabs} from '../nav/part_tabs';
import {Sidebar, useSidebarState} from '../nav/sidebar';
import type {NavTree} from '../nav/nav_tree';
import {CONTENT_ID, OnThisPage} from '../on_this_page/on_this_page';
import type {SourceLink} from '../on_this_page/on_this_page';
import {Search} from '../search/search';
import {MenuIcon} from '../site/icons';
import {SiteFooter} from '../site/site_footer';
import {SiteHeader} from '../site/site_header';
import type {SiteAppId} from '../site/site_links';
import type {Brand} from '../site/site_header';

/** Props of DocsShell. */
export interface DocsShellProps {
  tree: NavTree;
  brand: Brand;
  /** The project's repository, linked by the navbar's GitHub icon. */
  repositoryUrl: string;
  /** Links shown under a page's headings, e.g. its source. */
  sourceLinks?: (slug: string) => readonly SourceLink[];
  /** Which of the site's apps these docs are, for the footer. */
  siteApp?: SiteAppId;
}

/** The page frame every docs route renders inside. */
export function DocsShell({
  tree,
  brand,
  repositoryUrl,
  sourceLinks,
  siteApp,
}: DocsShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidebar, setSidebar] = useSidebarState();
  const slug = useCurrentSlug();

  useScrollToSection(CONTENT_ID);
  // A new page starts with the mobile drawer closed.
  useEffect(() => {
    setDrawerOpen(false);
  }, [slug]);

  return (
    <div className={`shell${sidebar === 'collapsed' ? ' collapsed' : ''}`}>
      <SiteHeader
        brand={brand}
        siteApp={siteApp}
        // The open sidebar names the app; collapsed, the navbar shows the logo.
        brandDisplay={sidebar === 'collapsed' ? 'logo' : 'name'}
        leading={
          <button
            className="icon-button menu-button"
            aria-label={drawerOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={drawerOpen}
            onClick={() => {
              setDrawerOpen(open => !open);
            }}
          >
            <MenuIcon />
          </button>
        }
        nav={<PartTabs tree={tree} />}
        search={<Search tree={tree} />}
        repositoryUrl={repositoryUrl}
      />
      <div
        className={`drawer-scrim${drawerOpen ? ' open' : ''}`}
        onClick={() => {
          setDrawerOpen(false);
        }}
      />
      <Sidebar
        tree={tree}
        open={drawerOpen}
        state={sidebar}
        onStateChange={setSidebar}
      />
      <main className="content" id={CONTENT_ID}>
        <Outlet />
        <SiteFooter current={siteApp} />
      </main>
      <OnThisPage links={sourceLinks?.(slug)} />
    </div>
  );
}
