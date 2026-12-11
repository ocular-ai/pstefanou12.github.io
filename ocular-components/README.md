# ocular-components

React components the site's apps share. Generic: nothing here knows about
delphi.ai or MMA; apps hand in their data (a typed `NavTree`, `SearchEntry[]`, a `Brand`).

```tsx
import 'ocular-styles';
import {DocsShell, PROSE_COMPONENTS} from 'ocular-components';

const tree: NavTree = {parts: [{id: 'start', title: 'Get started', sections: [...]}]};

<Route element={<DocsShell tree={tree} brand={{mark: 'δ', name: 'delphi.ai'}} repositoryUrl="..." />}>
  ...
</Route>
```

| Folder | Exports |
|---|---|
| `nav/` | `NavTree` and its lookups (`partOf`, `breadcrumb`, `neighbours`, ...), `Sidebar`, `PartTabs`, `PrevNext` |
| `site/` | `SiteHeader`, the navbar every app shares (brand, app nav, search slot, GitHub link, theme toggle), and its icons |
| `shell/` | `DocsShell`: `SiteHeader`, sidebar, the routed page (`<Outlet/>`), "On this page" |
| `search/` | `SearchBox` (Ctrl+K) over any `SearchEntry[]` of routes; `Search`, the docs' box over a `NavTree` |
| `on_this_page/` | `OnThisPage`, with optional source links |
| `theme/` | `useTheme`, `ThemeControls` (palette and light/dark buttons), and `themeBootScript`; Beige in the system's mode by default, one stored choice shared across apps |
| `prose/` | What MDX prose renders with: `SectionHeading` (`H2`–`H4`, with a copy-link button), `CodeBlock`, `Callout`, `Table`, `Description`, `ResultTable`, `Tex`, `Anchor`, and `PROSE_COMPONENTS` |
| `hooks/` | `useCurrentSlug`; `useScrollToSection`, which opens `/slug#section` links at their section |
| `vite/` | Build plugins, imported from `ocular-components/vite`: `mdxPlugin()` (the shared MDX pipeline) and `themeBootPlugin()` (applies the stored theme before first paint) |

Apps import `ocular-components/vite` in their `vite.config.ts` and run Vite with
`--configLoader runner`, since the plugins are TypeScript sources.

Styling comes from `ocular-styles`; components only set class names.
Peer dependencies: React 18, React Router 6, prism-react-renderer, KaTeX.

```bash
npm test -w ocular-components        # Vitest + Testing Library
npm run typecheck -w ocular-components
```
