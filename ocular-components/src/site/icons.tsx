/**
 * @fileoverview The site's icons, in the homepage's line style: 24-unit
 * outlines that the `.icon` rule in ocular-styles strokes in the text color.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import type {ReactNode} from 'react';

/** An outline icon; its size, stroke and color come from the `.icon` rule. */
function Icon({children}: {children: ReactNode}) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

/** Three bars: opens a navigation drawer. */
export function MenuIcon() {
  return (
    <Icon>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </Icon>
  );
}

/** A house: goes to the site's homepage. */
export function HomeIcon() {
  return (
    <Icon>
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <path d="M9 22V12h6v10" />
    </Icon>
  );
}

/** GitHub's cat, as the homepage draws it. */
export function GitHubIcon() {
  return (
    <Icon>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
    </Icon>
  );
}

/** LinkedIn's mark, as the homepage draws it. */
export function LinkedInIcon() {
  return (
    <Icon>
      <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </Icon>
  );
}

/** X's bird, as the homepage draws it. */
export function XIcon() {
  return (
    <Icon>
      <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
    </Icon>
  );
}

/** Strava's chevrons, as the homepage draws them. */
export function StravaIcon() {
  return (
    <Icon>
      <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
    </Icon>
  );
}

/** A chain link: copies a link to a section. */
export function LinkIcon() {
  return (
    <Icon>
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </Icon>
  );
}

/** A magnifying glass: marks a search box. */
export function SearchIcon() {
  return (
    <Icon>
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </Icon>
  );
}

/** A painter's palette: switches the color palette. */
export function PaletteIcon() {
  return (
    <Icon>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.9 1.4-1.8-.3-1 .4-2 1.5-2H17a4 4 0 0 0 4-4c0-5.5-4-10.2-9-10.2z" />
      <circle cx="7.5" cy="11" r="1" />
      <circle cx="10" cy="7" r="1" />
      <circle cx="15" cy="7.5" r="1" />
    </Icon>
  );
}

/** A panel with a sidebar: collapses or expands the sidebar. */
export function SidebarIcon() {
  return (
    <Icon>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M9 4v16" />
    </Icon>
  );
}

/** A sun: switches to the light theme. */
export function SunIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </Icon>
  );
}

/** A crescent moon: switches to the dark theme. */
export function MoonIcon() {
  return (
    <Icon>
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </Icon>
  );
}
