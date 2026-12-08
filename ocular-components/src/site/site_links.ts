/**
 * @fileoverview Where the site links: its own apps, which every app's navbar
 * and footer link between, and the owner's profiles elsewhere.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

/** The apps the site serves, by id. */
export type SiteAppId = 'home' | 'mma' | 'delphi';

/** One app of the site, served at `path` under the site's root. */
export interface SiteApp {
  readonly id: SiteAppId;
  readonly label: string;
  /** Relative to the site root, e.g. "mma/"; "" for the homepage. */
  readonly path: string;
}

/** Every app of the site, in the order footers list them. */
export const SITE_APPS: readonly SiteApp[] = [
  {id: 'home', label: 'Home', path: ''},
  {id: 'mma', label: 'hardcore.MMA', path: 'mma/'},
  {id: 'delphi', label: 'delphi.ai docs', path: 'delphi/'},
];

/**
 * The href of `app` from a page of another app. Every app is served one
 * folder below the site root, and the site itself under a sub-path on
 * GitHub Pages, so links climb one folder rather than starting at "/".
 */
export function siteAppHref(app: SiteApp): string {
  return `../${app.path}`;
}

/** The homepage, as SITE_APPS lists it. */
export const SITE_HOME: SiteApp = SITE_APPS[0];

/** The networks a profile can be on; each has its icon. */
export type SocialNetwork = 'linkedin' | 'github' | 'x' | 'strava';

/** A profile on another site. */
export interface SocialLink {
  readonly network: SocialNetwork;
  readonly label: string;
  readonly href: string;
}

/** Every profile, in the order footers show them. */
export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    network: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/patroklos-stefanou/',
  },
  {network: 'github', label: 'GitHub', href: 'https://github.com/pstefanou12'},
  {network: 'x', label: 'X', href: 'https://x.com/formyxscarfalo1/'},
  {
    network: 'strava',
    label: 'Strava',
    href: 'https://www.strava.com/athletes/23695440',
  },
];
