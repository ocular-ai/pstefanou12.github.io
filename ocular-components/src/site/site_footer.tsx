/**
 * @fileoverview The footer every app shares: links to the site's other apps
 * and to the site owner's profiles.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {ComponentType} from 'react';

import {GitHubIcon, LinkedInIcon, StravaIcon, XIcon} from './icons';
import {SITE_APPS, SOCIAL_LINKS, siteAppHref} from './site_links';
import type {SiteAppId, SocialNetwork} from './site_links';

const SOCIAL_ICONS: Readonly<Record<SocialNetwork, ComponentType>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  x: XIcon,
  strava: StravaIcon,
};

/** Props of SiteFooter. */
export interface SiteFooterProps {
  /** The app showing the footer, marked as the current page. */
  current?: SiteAppId;
}

/** The site's apps, then a row of profile links. */
export function SiteFooter({current}: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <nav className="site-apps" aria-label="Site">
        {SITE_APPS.map(app => (
          <a
            key={app.id}
            href={siteAppHref(app, current)}
            aria-current={app.id === current ? 'page' : undefined}
          >
            {app.label}
          </a>
        ))}
      </nav>
      <nav className="site-profiles" aria-label="Profiles">
        {SOCIAL_LINKS.map(link => {
          const SocialIcon = SOCIAL_ICONS[link.network];
          return (
            <a
              key={link.network}
              className="icon-button"
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
            >
              <SocialIcon />
            </a>
          );
        })}
      </nav>
    </footer>
  );
}
