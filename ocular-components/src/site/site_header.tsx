/**
 * @fileoverview The navbar every app on the site shares: brand, the app's own
 * navigation, search, a repository link, the site's homepage and the theme
 * toggle.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {ReactNode} from 'react';
import {Link} from 'react-router-dom';

import {ThemeControls} from '../theme/theme_toggle';
import {GitHubIcon, HomeIcon} from './icons';
import {SITE_HOME, siteAppHref} from './site_links';
import type {SiteAppId} from './site_links';

/** What the navbar shows at its left. */
export interface Brand {
  readonly name: string;
  /** A one-character mark, e.g. "δ". */
  readonly mark?: string;
  /** A logo image shown instead of the mark, relative to the page. */
  readonly logoSrc?: string;
  readonly version?: string;
}

/** Props of SiteHeader. */
export interface SiteHeaderProps {
  brand: Brand;
  /** Before the brand, e.g. a button opening a navigation drawer. */
  leading?: ReactNode;
  /** The app's own navigation, after the brand. */
  nav?: ReactNode;
  /** A search box, at the right. */
  search?: ReactNode;
  /** A repository linked by a GitHub icon. */
  repositoryUrl?: string;
  /**
   * What the brand shows: its logo (or mark) and name, the default; only
   * its name; or only its logo, as the docs do while their sidebar is
   * collapsed.
   */
  brandDisplay?: 'both' | 'name' | 'logo';
  /** The app showing the navbar; the homepage has no link home. */
  siteApp?: SiteAppId;
}

/** The navbar; its brand links to the app's home route. */
export function SiteHeader({
  brand,
  leading,
  nav,
  search,
  repositoryUrl,
  brandDisplay = 'both',
  siteApp,
}: SiteHeaderProps) {
  const showLogo = brandDisplay !== 'name';
  const showName = brandDisplay !== 'logo' || !brand.logoSrc;
  return (
    <header className="topbar">
      {leading}
      <Link to="/" className="brand" aria-label={brand.name}>
        {showLogo &&
          (brand.logoSrc ? (
            <img className="brand-logo" src={brand.logoSrc} alt="" />
          ) : (
            brand.mark && <span className="brand-mark">{brand.mark}</span>
          ))}
        {showName && <span className="brand-name">{brand.name}</span>}
        {brand.version && (
          <span className="brand-version">{brand.version}</span>
        )}
      </Link>
      {nav}
      <div className="topbar-end">
        {search}
        {siteApp !== 'home' && (
          <a
            className="icon-button"
            href={siteAppHref(SITE_HOME, siteApp)}
            aria-label="Site home"
            title="Site home"
          >
            <HomeIcon />
          </a>
        )}
        {repositoryUrl && (
          <a
            className="icon-button"
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${brand.name} on GitHub`}
          >
            <GitHubIcon />
          </a>
        )}
        {(siteApp !== 'home' || repositoryUrl) && (
          <span className="topbar-divider" aria-hidden="true" />
        )}
        <ThemeControls />
      </div>
    </header>
  );
}
