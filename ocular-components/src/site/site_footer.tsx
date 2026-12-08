/**
 * @fileoverview The footer every app shares: links to the site owner's
 * profiles.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {ComponentType} from 'react';

import {GitHubIcon, LinkedInIcon, StravaIcon, XIcon} from './icons';
import {SOCIAL_LINKS} from './site_links';
import type {SocialNetwork} from './site_links';

const SOCIAL_ICONS: Readonly<Record<SocialNetwork, ComponentType>> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
  x: XIcon,
  strava: StravaIcon,
};

/** A row of profile links. */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <nav aria-label="Profiles">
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
