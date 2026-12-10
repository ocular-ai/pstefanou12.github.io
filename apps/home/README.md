# home

The homepage, served at the site root: a typed greeting, about, links and
race results, inside the shared navbar and footer.

- **Content** is typed data: `src/content/links.ts` (projects, papers,
  talks) and `src/content/racing.ts` (results, most recent first). Edit those,
  not the components.
- **Assets** in `public/` are served as they are: `img/` (the favicon) and
  `resources/` (the resume).
- **Theme and profiles** come from `ocular-components`, like every app's.

```bash
just dev home    # hot reload
just preview     # the whole site, the homepage at /
```
