# pstefanou12.github.io

Patroklos Stefanou's site, live at
**<https://ocular-ai.github.io/pstefanou12.github.io/>**. It serves three
things:

| Path | What | Source |
|---|---|---|
| `/` | The homepage: about, links, racing results | `index.html`, `css/`, `js/` |
| `/mma/` | hardcore.MMA: UFC card previews, recaps, picks and betting results | `apps/mma/` |
| `/delphi/` | The [delphi.ai](https://github.com/ocular-ai/delphi.ai) documentation | `apps/delphi-docs/` |

The site is moving to React and TypeScript, one app at a time, on top of
shared packages. The delphi.ai docs and hardcore.MMA are migrated; the
homepage is next. Every migrated app shares one navbar, search box,
light/dark toggle (the choice carries across apps) and footer.

## Quick start

Requires Node 20, [`just`](https://github.com/casey/just), and Python 3 for
`just preview`, the scrapers' tests and the MMA scrapers.

```bash
just install     # npm ci
just preview     # build _site/ and serve it at http://localhost:8000/
```

## Layout

```
ocular-styles/      Shared CSS: Beige and Dracula palettes (light and dark), primitives, navbar, docs shell, prose
ocular-components/  Shared React: navbar, footer, search, theme toggle, docs shell, prose,
                    and the Vite plugins every app builds with
apps/
  delphi-docs/      The delphi.ai docs (Vite + React + MDX), built to /delphi/
  mma/              hardcore.MMA (Vite + React + MDX), built to /mma/; its data,
                    pages, images and Python scrapers
index.html css/ js/ The homepage, not yet migrated
tools/eslint/       The file-header lint rule
.claude/skills/     Repeatable workflows: MMA research/preview/recap, docs updates
```

npm workspaces tie `ocular-styles`, `ocular-components` and `apps/*`
together. Anything two apps could use belongs in `ocular-components` or
`ocular-styles`, not in an app. See each folder's README:

- [`ocular-styles`](ocular-styles/README.md): tokens and CSS.
  Colors come only from tokens, so the light/dark switch works everywhere.
- [`ocular-components`](ocular-components/README.md): React
  components with no app-specific knowledge.
- [`apps/delphi-docs`](apps/delphi-docs/README.md): how the docs read the
  delphi.ai API manifest.
- [`apps/mma`](apps/mma/README.md): how a card's data and pages fit
  together, and the scrapers that create and update them.

## Commands

Everything runs through `just` (`just --list` shows them all):

| Command | Does |
|---|---|
| `just dev [app]` | One app with hot reload: `delphi-docs` (the default) or `mma` |
| `just check` | Lint (gts and file headers), typecheck, unit tests (Vitest and the scrapers' Python tests). Run it before every commit. |
| `just smoke` | Build `_site/` and run every app's Playwright smoke tests, desktop and mobile |
| `just preview` | Serve `_site/`, which is exactly what Pages deploys |
| `just fmt` | Apply ESLint and Prettier fixes |
| `just docs-api` | Fetch the delphi.ai API manifest for the version pinned in `apps/delphi-docs/delphi-version` |

The smoke test serves `_site/` under `/pstefanou12.github.io/`, the way Pages
does, so a root-absolute path (`/mma/...`) fails it. Use relative paths.
Locally, `CHROMIUM_PATH=<path to chrome>` uses an installed Chromium instead
of Playwright's download.

## Deploy

[`.github/workflows/release.yml`](.github/workflows/release.yml) runs
`just check` and `just smoke` on every pull request. On `main` it also
uploads `_site/` and deploys it to GitHub Pages. Build output (`_site/`,
`dist/`) is never committed.

## Content workflows

**hardcore.MMA.** Use the Claude Code skills in `.claude/skills/`:

1. `research`: per-fighter notes for a card, from Wikipedia.
2. `preview`: scrape the card, add it to `apps/mma/src/data/cards.json`,
   write `apps/mma/src/content/previews/<card-id>.mdx` from the notes, and
   record the picks in `cards.json`.
3. `recap`: scrape the results, update `cards.json` with results and the
   rating, and write `apps/mma/src/content/recaps/<card-id>.mdx`.

Pages hold only prose; picks, results and odds live in `cards.json`.
Posters and photos go in `apps/mma/public/img/`. See
[apps/mma](apps/mma/README.md).

**delphi.ai docs.** Use the `delphi-docs` skill, or bump
`apps/delphi-docs/delphi-version` and run `just docs-api`. Guide pages are
MDX in `apps/delphi-docs/src/content/`.

## Conventions

[CLAUDE.md](CLAUDE.md) has the rules for every change: the Google TypeScript
Style Guide enforced by gts, file headers, naming, typing, and tests with
every change.
