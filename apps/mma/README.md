# mma (hardcore.MMA)

UFC card previews, picks, recaps and betting results, served at `/mma/`.
Built with Vite, React and MDX on `ocular-components` and `ocular-styles`, with the
same navbar, search, theme toggle and footer as the rest of the site.

```bash
just dev mma      # hot reload at http://localhost:5173/
just test         # includes the content checks below
just test-py      # the scrapers' unit tests
```

## How a page is put together

| What | Where | Written by |
|---|---|---|
| Every card: title, date, rating, poster, and per fight the pick, result and odds | `src/data/cards.json` | The scrapers, plus picks by hand |
| One page per card and kind: prose only | `src/content/{previews,recaps}/<card-id>.mdx` | The `preview` and `recap` skills |
| Posters and in-article photos | `public/img/` | By hand |
| Research notes (not committed) | `notes/` | The `research` skill |

**`cards.json` is the one source of picks, results and odds.** A page never
repeats them; it names each fight by its key and the app looks the rest up:

```mdx
## Main Card

<Fight bout="Islam Makhachev vs. Ian Machado Garry">

**Islam Makhachev** overwhelmed **Ian Machado Garry** with grappling...

</Fight>

## Betting Results

<BettingResults />
```

A card has a recap or a preview exactly when its MDX file exists: there is
no URL field to keep in sync. Routes are `#/recaps/<id>` and
`#/previews/<id>`.

MDX pages can use:

| Component | Renders |
|---|---|
| `<Fight bout="A vs. B">` | A recap's fight: heading, result, the pick marked ✓ or ✗, then the prose inside |
| `<FightPreview bout="A vs. B">` … `<Reasoning>` | A preview's fight: heading, context, then the pick and method above the reasoning |
| `<BettingResults />` | $1 on every pick at the best price, settled |
| `<ProjectedReturns />` | $1 on every pick at the best price, projected |
| `<Figure src="x.jpg" alt="…" float="left" width={300} />` | A photo from `public/img/` beside the text |
| `<Tweet href="…" byline="…">` | A quoted post from X, upgraded to the embed where X's script loads |

Plus the shared prose components (headings with copy-link buttons, code,
tables, callouts).

Write prose as Markdown, with a blank line around every tag. Escape `$` as
`\$`: dollar signs otherwise start math.

Older cards (UFC 320 to 325 and some Fight Nights) predate fight data in
`cards.json`. Their pages carry what they need as props instead:
`<Fight bout="…" result="KO (punches) at R1 0:39">`, and
`<FightPreview bout="…" pick="…" method="…">`, with `pick=""` where no pick
was made.

### Checks

`src/content/registry_test.ts` fails when:

- a page names no card;
- a fight's `bout` is not in its card, unless it carries its own result or
  pick;
- a page repeats a result or pick that `cards.json` already holds;
- a photo or poster is missing from `public/img/`.

`src/data/cards.ts` checks `cards.json` against the `Card` type when the app
loads, and names the first card that does not match.

### Old URLs

The pre-React pages lived at `mma/mma.html` and
`mma/db/{recaps,previews}/<id>.html`. The build writes a small redirect page
at each of those paths (`src/build/legacy_redirects.ts`), so shared links
still work; nothing is committed for them.

## The scrapers

Python, in `scraping/`. Install their dependencies once:

```bash
pip install cloudscraper beautifulsoup4 requests
```

Run them from the repository root:

```bash
PYTHONPATH=apps/mma python3 -m scraping.bin.scraping_main <mode> [options]
```

| Mode | Does |
|---|---|
| `--research <wikipedia-url>` | Every fighter's record, streak and recent fights, saved to `notes/<card-id>.json` |
| `--preview <wikipedia-url>` | Adds the card to `cards.json` with empty picks and an odds scaffold, and writes `src/content/previews/<card-id>.mdx` |
| `--fightodds <event-pk-or-url> --card-id <card-id>` | Moneyline odds from fightodds.io into the card's fights, with the best-EV book for each pick |
| `--recap <wikipedia-url> --rating 7.6` | Results and rating into `cards.json`, keeping picks and odds, and writes `src/content/recaps/<card-id>.mdx` |

Add `--driver` to scrape with Selenium (Firefox) instead of requests. A page
that already exists is never overwritten.

### A card's life

Before the event:

1. `--research`, then the `research` skill writes notes from it.
2. `--preview`, then the `preview` skill writes the page and fills in each
   fight's `prediction` in `cards.json`.
3. `--fightodds`, once the picks are in.
4. Add the poster as `public/img/<card_id>_poster.jpg`, the name the script
   prints.

After the event: `--recap`, then the `recap` skill writes the page.

### Card ids

Card ids come from the event name:

| Event | Card id |
|---|---|
| UFC 326 | `ufc-326` |
| UFC Fight Night: Royval vs Kape | `ufc-fight-night-royval-kape` |

### `cards.json`

```json
{
  "id": "ufc-326",
  "title": "UFC 326",
  "subtitle": "Holloway vs. Oliveira 2",
  "date": "2026-03-07",
  "rating": 7.6,
  "poster": "ufc_326_poster.jpg",
  "location": "T-Mobile Arena, Las Vegas, Nevada, United States",
  "eventTime": "2026-03-07",
  "fights": {
    "Fighter A vs. Fighter B": {
      "prediction": {"winner": "Fighter A", "method": "Decision"},
      "result": {"winner": "Fighter A", "method": "Decision (unanimous)", "time": "R3 5:00"},
      "odds": {"DraftKings": {"Fighter A": -180, "Fighter B": 150}},
      "bestOdds": {
        "groundTruthProb": 0.6429,
        "bestOdds": {"platform": "Pinnacle", "odds": -165},
        "bestEv": 0.0412
      }
    }
  }
}
```

`rating` is null until the recap. A result's `winner` is a fighter, `draw`
or `no contest`; draws and no contests count as missed picks.

### Common issues

**Dates.** If the event page's date can't be parsed, it falls back to today.
Correct it in `cards.json`.

**Fighter names.** Odds match fighters by last name. A
`Warning: No match for '...'` usually means accents or spellings differ
between Wikipedia and fightodds.io.
