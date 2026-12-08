"""
MDX templates — the skeleton of a new preview or recap page.

Each fight's <FightPreview> or <Fight> names its cards.json key in `bout`;
the app reads the pick, result and odds from cards.json, so a page holds
only prose. Bracketed placeholders are for the writer to replace.

Public API:
    preview_template(event_data) -> str
    recap_template(event_data)   -> str
    write_page(kind, card_id, text) -> str | None
"""
import json
import os

from scraping import constants

PREVIEW_HEADER = ('{/* The preview of this card. Its header, picks and betting '
                  'tables come from data/cards.json. */}')
RECAP_HEADER = ('{/* The recap of this card. Its header, results, picks and '
                'betting tables come from data/cards.json. */}')


def bout_key(fight):
    """The fight's key in cards.json: "Fighter A vs. Fighter B"."""
    return f"{fight['fighter1']} vs. {fight['fighter2']}"


def jsx_attr(name, value):
    """A JSX attribute; a value with a quote or brace becomes an expression."""
    if any(c in value for c in '"{}'):
        return f'{name}={{{json.dumps(value, ensure_ascii=False)}}}'
    return f'{name}="{value}"'


def _sections(fights):
    """Fights grouped by card placement (Main Card, Prelims, ...), in order."""
    sections = {}
    for fight in fights:
        sections.setdefault(fight['card_placement'], []).append(fight)
    return sections


def _blocks(*blocks):
    return '\n\n'.join(blocks) + '\n'


def preview_template(event_data):
    """A preview: overview, a <FightPreview> per fight, projected returns."""
    blocks = [
        PREVIEW_HEADER,
        '## Overview',
        '[Add your event overview here - describe the card, main storylines, '
        'significance]',
    ]
    for section, fights in _sections(event_data['fights']).items():
        blocks.append(f'## {section} Picks')
        for fight in fights:
            blocks += [
                f"<FightPreview {jsx_attr('bout', bout_key(fight))}>",
                "[Add fight context: records, recent form, styles, what's at "
                'stake]',
                '<Reasoning>',
                '[Explain your pick - why will this fighter win? What '
                'advantages do they have?]',
                '</Reasoning>',
                '</FightPreview>',
            ]
    blocks += ['## Projected Betting Returns', '<ProjectedReturns />']
    return _blocks(*blocks)


def recap_template(event_data):
    """A recap: summary, a <Fight> per fight, betting results."""
    blocks = [RECAP_HEADER, '## Summary', '[Add your event summary here]']
    for section, fights in _sections(event_data['fights']).items():
        blocks.append(f'## {section}')
        for fight in fights:
            blocks += [
                f"<Fight {jsx_attr('bout', bout_key(fight))}>",
                '[Add your fight recap here]',
                '</Fight>',
            ]
    blocks += ['## Betting Results', '<BettingResults />']
    return _blocks(*blocks)


def page_path(kind, card_id):
    """Where a card's page lives: kind is 'preview' or 'recap'."""
    return f'{constants.CONTENT_DIR}/{kind}s/{card_id}.mdx'


def write_page(kind, card_id, text):
    """Writes a new page and returns its path; never overwrites a written one."""
    path = page_path(kind, card_id)
    if os.path.exists(path):
        print(f'! {path} exists; left as it is')
        return None
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(text)
    return path
