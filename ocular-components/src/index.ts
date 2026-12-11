/**
 * @fileoverview ocular-components: the React pieces the site's apps share.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

export {useCurrentSlug} from './hooks/use_current_slug';
export {
  SECTION_WAIT_MS,
  useScrollToSection,
} from './hooks/use_scroll_to_section';
export {
  allPages,
  breadcrumb,
  firstPageOf,
  neighbours,
  pageBySlug,
  partOf,
  sectionOf,
  titlesSections,
} from './nav/nav_tree';
export type {
  NavPage,
  NavPart,
  NavSection,
  NavTree,
  Neighbours,
} from './nav/nav_tree';
export {PartTabs} from './nav/part_tabs';
export type {PartTabsProps} from './nav/part_tabs';
export {PrevNext} from './nav/prev_next';
export type {PrevNextProps} from './nav/prev_next';
export {SIDEBAR_STORAGE_KEY, Sidebar, useSidebarState} from './nav/sidebar';
export type {SidebarProps, SidebarState} from './nav/sidebar';
export {CONTENT_ID, OnThisPage} from './on_this_page/on_this_page';
export type {OnThisPageProps, SourceLink} from './on_this_page/on_this_page';
export {Anchor} from './prose/anchor';
export {Callout} from './prose/callout';
export type {CalloutKind, CalloutProps} from './prose/callout';
export {CodeBlock} from './prose/code_block';
export type {CodeBlockProps} from './prose/code_block';
export {MdxBody} from './prose/mdx_body';
export type {MdxBodyProps, MdxLoader, MdxModule} from './prose/mdx_body';
export {PROSE_COMPONENTS} from './prose/prose_components';
export {ResultTable} from './prose/result_table';
export {
  DEFAULT_COPIED_MS,
  H2,
  H3,
  H4,
  SectionHeading,
  useSectionUrl,
} from './prose/section_heading';
export type {
  FixedHeadingProps,
  SectionHeadingProps,
  SectionLevel,
} from './prose/section_heading';
export type {ResultRow, ResultTableProps} from './prose/result_table';
export {Description, Table} from './prose/table';
export type {DescriptionProps} from './prose/table';
export {Tex} from './prose/tex';
export type {TexProps} from './prose/tex';
export {buildSearchIndex, searchEntries} from './search/search_index';
export type {SearchEntry} from './search/search_index';
export {Search} from './search/search';
export type {SearchProps} from './search/search';
export {DEFAULT_MAX_RESULTS, SearchBox} from './search/search_box';
export type {SearchBoxProps} from './search/search_box';
export {DocsShell} from './shell/docs_shell';
export type {DocsShellProps} from './shell/docs_shell';
export {
  GitHubIcon,
  HomeIcon,
  LinkIcon,
  LinkedInIcon,
  MenuIcon,
  MoonIcon,
  PaletteIcon,
  SearchIcon,
  SidebarIcon,
  StravaIcon,
  SunIcon,
  XIcon,
} from './site/icons';
export {SiteFooter} from './site/site_footer';
export type {SiteFooterProps} from './site/site_footer';
export {SiteHeader} from './site/site_header';
export type {Brand, SiteHeaderProps} from './site/site_header';
export {
  SITE_APPS,
  SITE_HOME,
  SOCIAL_LINKS,
  siteAppHref,
} from './site/site_links';
export type {
  SiteApp,
  SiteAppId,
  SocialLink,
  SocialNetwork,
} from './site/site_links';
export {ThemeControls} from './theme/theme_toggle';
export {
  DEFAULT_PALETTE,
  PALETTES,
  PALETTE_LABELS,
  PALETTE_STORAGE_KEY,
  THEMES,
  THEME_STORAGE_KEY,
  defaultTheme,
  isPalette,
  isTheme,
  themeBootScript,
} from './theme/theme_storage';
export type {Palette, Theme} from './theme/theme_storage';
export {useTheme} from './theme/use_theme';
export type {ThemeState} from './theme/use_theme';
