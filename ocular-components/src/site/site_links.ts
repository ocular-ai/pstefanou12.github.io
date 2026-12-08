/**
 * @fileoverview The site owner's profiles elsewhere: the one list every
 * app's footer and the homepage link to.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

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
