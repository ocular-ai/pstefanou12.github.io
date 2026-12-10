# ocular-styles

Shared CSS for the React apps in this repo. Each app imports it once:

```ts
import 'ocular-styles';            // everything, in cascade order
// or piecemeal: 'ocular-styles/tokens.css', 'ocular-styles/base.css', ...
```

| File | What it holds |
|---|---|
| `tokens.css` | Colors, fonts, radii, shadows, sizes. Colors come in palettes, Beige (the default) and Dracula, each in a light and a dark mode: `<html data-palette data-theme>` picks one. A test keeps every palette's text at WCAG AA contrast. |
| `site.css` | The navbar every app shares (brand, navigation, search, repository link, theme toggle). |
| `base.css` | Reset, `body`, and primitives: `.badge`, `.button`, `.card`, `.icon-button`, `.eyebrow`, `.lead`, `.muted`. |
| `shell.css` | The docs shell from `ocular-components`: sidebar, content, "On this page", prev/next, drawer. |
| `prose.css` | Long-form content: headings and their copy-link buttons, code blocks and tokens, math, tables, `.disclosure`, callouts. |

Colors come only from tokens; a component never hard-codes one. App-specific
classes live in the app, not here.
