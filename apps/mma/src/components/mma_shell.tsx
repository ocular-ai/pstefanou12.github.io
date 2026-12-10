/**
 * @fileoverview The frame of every hardcore.MMA page: the shared navbar with
 * event search, the routed page, and the shared footer.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {
  CONTENT_ID,
  SearchBox,
  SiteFooter,
  SiteHeader,
  useScrollToSection,
} from 'ocular-components';
import {Link, Outlet} from 'react-router-dom';

import {CARDS} from '../data/cards';
import {eventSearchEntries} from '../data/search';
import {upcoming} from './home';

const BRAND = {name: 'hardcore.MMA', logoSrc: 'img/hardcore_mma.png'};
const SEARCH_ENTRIES = eventSearchEntries(CARDS);
const HAS_UPCOMING = upcoming(CARDS).length > 0;

/** The page frame every route renders inside. */
export function MmaShell() {
  useScrollToSection(CONTENT_ID);
  return (
    <div className="mma">
      <SiteHeader
        brand={BRAND}
        siteApp="mma"
        nav={
          <nav className="part-tabs" aria-label="Sections">
            <Link className="part-tab" to={{pathname: '/', hash: 'recaps'}}>
              Recaps
            </Link>
            {HAS_UPCOMING && (
              <Link className="part-tab" to={{pathname: '/', hash: 'upcoming'}}>
                Upcoming
              </Link>
            )}
          </nav>
        }
        search={<SearchBox entries={SEARCH_ENTRIES} label="Search events" />}
      />
      <main className="mma-main" id={CONTENT_ID}>
        <Outlet />
      </main>
      <SiteFooter current="mma" />
    </div>
  );
}
