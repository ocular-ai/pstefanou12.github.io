# delphi-docs

The [delphi.ai](https://github.com/ocular-ai/delphi.ai) documentation,
served at `/delphi/`. Built with Vite, React and MDX on `ocular-components` and
`ocular-styles`.

```bash
just dev          # hot reload at http://localhost:5173/
just docs-api     # fetch the manifest for the pinned delphi version
```

## Where the content comes from

The API reference and most of the navigation come from delphi.ai's
**manifest**, `api.json`. delphi.ai exports it itself (`tools/export_api.py`,
run by `just docs-api` there), checks in CI that every public class can be
documented, and attaches `api.json` and its schema to each GitHub release.

This app documents one released version, the one in **`delphi-version`**.
`just docs-api` downloads that release's `api.json` and `api.schema.json`
into `src/generated/` and generates `src/generated/api_types.ts` from the
schema; the generated files are committed, so a build needs no network. To
document a new release, change `delphi-version` and run `just docs-api`.
`src/api_test.ts` fails if the manifest's version differs from the pin.

To preview unreleased work, export the manifest in a delphi.ai checkout and
copy it in:

```bash
(cd ~/delphi.ai && just docs-api)
DELPHI_API=~/delphi.ai/build/api just docs-api
```

The manifest lists nothing by hand:

- A **class** is documented if it is public and defined in a module named
  after it, or is a subclass of that class defined in the same module.
- Its **package** becomes a section of the navbar part named after the
  top-level package: `delphi.distributions.truncated` is *Distributions ›
  Truncated*.
- **Estimates**, **methods** and **properties** come from the class.
  **Hyperparameters** come from its config, grouped by the config class that
  declares each field.
- **Modules** lists every module, and `src/content/registry_test.ts` fails if
  an MDX page names a `delphi.` module or path that no longer exists.

What is written by hand here:

| Path | What it holds |
|---|---|
| `delphi-version` | The delphi.ai release these docs document. |
| `src/content/registry.ts` | The navbar's order, its guides, and which packages are parts. |
| `src/content/guides/<slug>.mdx` | Guides. |
| `src/content/classes/<ClassName>.mdx` | Optional prose and math for a class page. |
| `src/content/packages/<package>.mdx` | Optional prose for a section's overview. |
| `src/content/papers.ts` | Papers per class, until delphi.ai declares `references`. |
| `src/components/` | Class, package and guide page templates, API tables. |
| `smoke_tests/` | The docs' Playwright smoke test, run against the assembled site by `just smoke`. |
