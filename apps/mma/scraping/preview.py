import json
import os
from types import SimpleNamespace

from scraping import constants
from scraping import mdx_templates
from scraping import utils
from scraping.event_scraper import EventScraper


def _build_odds_scaffold(fighter1, fighter2):
    return {platform: {fighter1: None, fighter2: None} for platform in constants.PLATFORMS}


def _update_json_with_preview(preview_card, json_path=constants.JSON_PATH):
    if os.path.exists(json_path):
        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {"cards": []}

    existing_index = None
    for i, card in enumerate(data['cards']):
        if card['id'] == preview_card['id']:
            existing_index = i
            break

    if existing_index is not None:
        if not data['cards'][existing_index].get('location'):
            data['cards'][existing_index]['location'] = preview_card['location']
        if not data['cards'][existing_index].get('eventTime'):
            data['cards'][existing_index]['eventTime'] = preview_card['eventTime']
        if not data['cards'][existing_index].get('fights') and preview_card.get('fights'):
            data['cards'][existing_index]['fights'] = preview_card['fights']
    else:
        data['cards'].insert(0, preview_card)

    data['cards'].sort(key=lambda x: x['date'], reverse=True)

    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)


def run(args: SimpleNamespace, event_scraper: EventScraper):
    """Scrape the event, add its card to cards.json, and write a preview page skeleton."""
    print("Scraping event data...")
    event_data = event_scraper.scrape_event(args.url, mode='preview')

    print(f"\nEvent: {event_data['event_name']}")
    print(f"Date: {event_data['date']}")
    print(f"Location: {event_data['location']}")
    print(f"Fights found: {len(event_data['fights'])}\n")

    card_id = utils.generate_card_id(event_data['event_name'])
    print(f"Generated card ID: {card_id}\n")

    fights = {}
    for fight in event_data['fights']:
        matchup = f"{fight['fighter1']} vs. {fight['fighter2']}"
        fights[matchup] = {
            "prediction": {"winner": "", "method": ""},
            "result": None,
            "odds": _build_odds_scaffold(fight['fighter1'], fight['fighter2']),
        }

    title, subtitle = utils.extract_title(event_data['event_name'])
    preview_card = {
        "id": card_id,
        "title": title,
        "subtitle": subtitle,
        "date": event_data['date'],
        "rating": None,
        "poster": f"{card_id.replace('-', '_')}_poster.jpg",
        "location": event_data['location'],
        "eventTime": event_data['date'],
        "fights": fights,
    }

    _update_json_with_preview(preview_card)

    preview_path = mdx_templates.write_page(
        'preview', card_id, mdx_templates.preview_template(event_data))

    print(f"✓ JSON updated: {constants.JSON_PATH}")
    if preview_path:
        print(f"✓ Preview template generated: {preview_path}")
    print(f"✓ Poster filename: {card_id.replace('-', '_')}_poster.jpg")
    print(f"\n📋 Next steps:")
    print(f"  1. Add poster image to {constants.IMG_DIR}/")
    print(f"  2. Fill in the [Add your event overview here] section")
    print(f"  3. Add your major storyline sections")
    print(f"  4. Fill in fight analysis for each matchup; picks go in cards.json")
