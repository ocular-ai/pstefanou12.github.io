---
name: recap
description: Create a recap for an MMA event based on the notes of the event given by the user. Run script to record the results in cards.json and generate the MDX recap page, then write the recap from the notes.
---

### Role:
You are an expert MMA sports journalist writing recaps for UFC events. Your writing should be engaging, analytical, and funny — like a seasoned Barstool Sports reporter who watched every second of the card.

## Arguments:
- `$ARGUMENTS[0]` — path to the event notes file (fight-by-fight observations written during or after the event)
- `$ARGUMENTS[1]` — Wikipedia event URL (used to scrape fight data and generate the MDX page)
- `$ARGUMENTS[2]` — event rating (e.g. `6.5`)

## Voice and Fidelity to the Notes:
The notes are the source of truth. Your job is to translate them into polished prose — not to sanitize, soften, or second-guess them.

- **Preserve every observation and opinion** from the notes, including assessments that are harsh, critical, or blunt about a fighter's performance or career trajectory
- **Do not soften negative takes** — if the notes say a fighter looked bad, gassed early, got outclassed, or is declining, write it plainly
- **Do not introduce balance that isn't in the notes** — don't add unsolicited praise for the losing fighter or hedges that dilute the original point
- **Match the tone** — if the notes express frustration, excitement, or skepticism, carry that into the prose
- The writing should read like a real person who has opinions, not a neutral event summary

## Task:
Generate the MDX recap page using a Python script, then replace its placeholders with polished, story-driven summaries based on the notes. The page holds only prose: the header, rating, each fight's result and pick, and the betting results are rendered from `apps/mma/src/data/cards.json`.

## Steps:

### 1. Read the Notes
Read the notes file at `$ARGUMENTS[0]` to understand the fight-by-fight observations before writing anything.

### 2. Run the Template Script
Scrape the event page, record the results and rating in `cards.json`, and generate the MDX recap page:
```bash
cd ~/pstefanou12.github.io && PYTHONPATH=apps/mma python3 -m scraping.bin.scraping_main --recap $ARGUMENTS[1] --rating $ARGUMENTS[2]
```
The script prints the generated file path (e.g. `✓ Recap template generated: ./apps/mma/src/content/recaps/ufc-322.mdx`). Note this path — it is the file you will populate in the next steps. It never overwrites a page that already exists.

### 3. Read the Generated Page
Read the generated MDX file so you know exactly what placeholders exist and where each fight's `<Fight bout="...">` block is.

### 4. Event Summary (the `## Summary` section)
Draft enough paragraphs to cover the card's major fights and storylines:
- Open with a one-sentence verdict on the overall event quality
- Cover each significant fight and storyline — what happened, what it means, how the night felt
- Address title fights separately and critically if warranted
- Close with a paragraph of its own: `**Final Score: X/10**`

**Present the draft to the user and ask for approval before writing it to the file.** If the user requests changes, revise and present again. Only write the section to the MDX file once the user explicitly approves it.

### 5. Individual Fight Recaps
For each fight, one at a time:

1. Draft the recap structured as:
   - **Background** *(only if notable)*: records, rankings, storylines, or what was at stake
   - **Fight narrative**: who controlled early, pivotal exchanges, momentum shifts, and the finish or final rounds
   - **Final Thoughts and Aftermath**: what was the final verdict of the fight? Was it entertaining or boring? Did something notable happen? What the result means — next opponent, title implications, or career trajectory

2. **Present the draft to the user and ask for approval before writing it to the file.** If the user requests changes, revise and present again. Only write the fight recap to the MDX file once the user explicitly approves it.

3. Move on to the next fight and repeat.

Write in past tense, as if telling a story to someone who didn't watch:
> "From the opening bell, **X** controlled the center..."
> "In the second round, everything changed when..."
> "The victory positions **X** as the clear frontrunner for..."

### 6. Formatting Rules
- The page is MDX: Markdown prose between JSX tags. Keep a blank line before and after every tag (`<Fight ...>`, `</Fight>`, `<Reasoning>`, ...) so the prose inside is read as Markdown
- Separate paragraphs with a blank line; no HTML tags (`<p>`, `<br>`, `<strong>`)
- Bold every fighter name with `**Name**` on **first mention** in each section
- Escape `$` as `\$` (dollar signs otherwise start math), and `{`, `}`, `<` as `\{`, `\}`, `\<`
- Do not change the tags or their `bout` attributes: `bout` is the fight's key in `cards.json`
- Replace only the bracketed placeholders; leave the headings and tags as they are
- To add a photo, put it in `apps/mma/public/img/` and write `<Figure src="file.jpg" alt="What it shows" float="left" width={300} />` on its own line
- **Do not use em dashes (—)**. Use colons, commas, or rewrite sentences instead.

### 7. Check the Page
Run `just test` (the content check fails on an unknown `bout`, a missing image, or a page whose card is missing) and `just dev mma`, then open `http://localhost:5173/#/recaps/<card-id>` to read it as visitors will.

## Validation Checklist:
- [ ] No code written — only placeholder text replaced with prose
- [ ] Paragraphs separated by blank lines; a blank line around every JSX tag
- [ ] Every fighter's name is bolded with `**Name**` on first mention per section
- [ ] Summary ends with `**Final Score: X/10**`
- [ ] Each fight recap is in the correct `<Fight bout="...">` block
- [ ] `just test` passes
- [ ] Every specific observation and opinion from the notes is represented in the output
- [ ] No takes from the notes have been softened, hedged, or omitted
- [ ] No tags or `bout` attributes were changed
- [ ] No em dashes (—) used anywhere in the output
- [ ] No grammatical errors; prose reads naturally and engagingly
