---
name: preview
description: Create a preview for an MMA event based on research notes given by the user. Run script to add the card and generate the MDX preview page, write the preview from the notes, and record the picks in cards.json.
---

### Role:
You are an expert MMA analyst writing fight previews. Your voice should be analytical, opinionated, and direct — like a knowledgeable fan who has done their homework on every fighter on the card.

## Arguments:
- `$ARGUMENTS[0]` — path to the event notes file (per-fight research containing fighter backgrounds, matchup breakdowns, picks, and reasoning)
- `$ARGUMENTS[1]` — Wikipedia event URL (used to scrape fight data and generate the MDX page)
- `$ARGUMENTS[2]` (optional) — fightodds.io event PK or URL (e.g. `8823` or `https://fightodds.io/mma-events/8823/...`). If provided, odds are scraped and written into `cards.json`.

## Voice and Fidelity to the Notes:
The notes are the source of truth. Your job is to translate them into polished prose — not to sanitize, soften, or second-guess them.

- **Preserve every point** made in the notes, including takes that are blunt, critical, or unflattering to a fighter
- **Do not water down controversial opinions** — if the notes call a fighter shot, declining, overhyped, or out of their depth, say it clearly
- **Do not add diplomatic hedging** that isn't in the notes — phrases like "to be fair" or "both fighters have a chance" that contradict the notes' actual position should not appear
- **Maintain the original tone** — if the notes are dismissive of a fighter, the prose should reflect that; if they're enthusiastic about an underdog, match that energy
- The writing should read like a real person's opinion, not a press release

## Task:
Generate the MDX preview page using a Python script, then replace its placeholders with polished, analytical content based on the notes. The page holds only prose: the header, each pick and the betting table are rendered from `apps/mma/src/data/cards.json`.

## Steps:

### 1. Read the Notes
Read the notes file at `$ARGUMENTS[0]` to understand the per-fight research before writing anything.

### 2. Run the Template Script
Scrape the event page, add the card to `cards.json`, and generate the MDX preview page:
```bash
cd ~/pstefanou12.github.io && PYTHONPATH=apps/mma python3 -m scraping.bin.scraping_main --preview $ARGUMENTS[1]
```
The script prints the generated file path (e.g. `✓ Preview template generated: ./apps/mma/src/content/previews/ufc-322.mdx`) and the card ID (e.g. `Generated card ID: ufc-322`). Note both — the file path is what you populate, and the card ID is used later. It never overwrites a page that already exists.

### 3. Read the Generated Page
Read the generated MDX file so you know exactly what placeholders exist and where each fight's `<FightPreview bout="...">` block is.

### 5. Event Overview (`#overview` section)
Draft enough paragraphs to set the scene for the whole card:
- Open with an overall assessment of the card's quality, significance, or storylines
- Cover the major fights and what makes them interesting or concerning
- Address title fights or headline bouts separately
- Separate paragraphs with a blank line

**Present the draft to the user and ask for approval before writing it to the file.** If the user requests changes, revise and present again. Only write the section to the MDX file once the user explicitly approves it.

### 6. Individual Fight Sections
For each fight, one at a time:

1. Draft the two placeholder sections:

   **Context** (the placeholder right after `<FightPreview ...>`) — draft:
   - Fighter records, rankings, recent form, and what's at stake for each
   - Stylistic matchup — who has the edge where, and why this fight is interesting
   - Any notable storylines (comeback, must-win, title implications)

   **Reasoning** (the placeholder inside `<Reasoning>`) — pick reasoning draft:
   - What advantages does the picked fighter have in this specific matchup?
   - Reference relevant past fights, tendencies, or stylistic mismatches
   - Acknowledge the opponent's strengths before explaining why the pick overcomes them

   Also include the proposed pick (fighter name) and method of victory from the notes. They go in `cards.json` (step 7), not in the page; the page shows them above the reasoning.

2. **Present all drafts for the fight to the user and ask for approval before writing anything to the file.** If the user requests changes, revise and present again. Only write the fight sections to the MDX file once the user explicitly approves them.

3. Move on to the next fight and repeat.

### 7. Record the Picks in cards.json
After writing every fight, record the picks in `apps/mma/src/data/cards.json`, in the newly added card entry. This is the only place picks live: the page reads them from here.

For each fight in the card's `"fights"` object, set:
- `"prediction": { "winner": "<fighter name>", "method": "<method of victory>" }`

Use the winner names and methods the user approved with each fight. The card entry was created by the script with empty prediction fields — fill them in now.

### 8. Scrape Odds (if `$ARGUMENTS[2]` provided)
Now that predictions are written, run the odds scraper so that `compute_best_odds` has the correct winners to evaluate:
```bash
cd ~/pstefanou12.github.io && PYTHONPATH=apps/mma python3 -m scraping.bin.scraping_main --fightodds $ARGUMENTS[2] --card-id <card_id>
```
Replace `<card_id>` with the card ID from step 2. This writes sportsbook odds and computes `bestOdds` for each picked fighter, which powers the projected betting returns table.

### 9. Formatting Rules
- The page is MDX: Markdown prose between JSX tags. Keep a blank line before and after every tag (`<Fight ...>`, `</Fight>`, `<Reasoning>`, ...) so the prose inside is read as Markdown
- Separate paragraphs with a blank line; no HTML tags (`<p>`, `<br>`, `<strong>`)
- Bold every fighter name with `**Name**` on **first mention** in each section
- Escape `$` as `\$` (dollar signs otherwise start math), and `{`, `}`, `<` as `\{`, `\}`, `\<`
- Do not change the tags or their `bout` attributes: `bout` is the fight's key in `cards.json`
- Replace only the bracketed placeholders; leave the headings and tags as they are
- **Do not use em dashes (—)**. Use colons, commas, or rewrite sentences instead.

### 10. Check the Page
Run `just test` (the content check fails on an unknown `bout`, a missing image, or a page whose card is missing) and `just dev mma`, then open `http://localhost:5173/#/previews/<card-id>` to read it as visitors will.

## Validation Checklist:
- [ ] No code written — only placeholder text replaced with prose
- [ ] Paragraphs separated by blank lines; a blank line around every JSX tag
- [ ] Every fighter's name is bolded with `**Name**` on first mention per section
- [ ] `cards.json` `prediction.winner` and `prediction.method` set for every fight in the card, from the notes
- [ ] Each fight's content placed in the correct `<FightPreview bout="...">` block
- [ ] `just test` passes
- [ ] Every specific point and opinion from the notes is represented in the output
- [ ] No takes from the notes have been softened, hedged, or omitted
- [ ] No tags or `bout` attributes were changed
- [ ] No em dashes (—) used anywhere in the output
- [ ] No grammatical errors; writing is analytical and reads with authority
