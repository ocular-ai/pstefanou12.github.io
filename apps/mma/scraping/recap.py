"""
Recap — updates cards.json after an event and writes a recap page skeleton.

Scrapes result data, merges it with any existing predictions and odds in
cards.json, and writes an MDX recap template to apps/mma/src/content/recaps/.

Public API:
    run(args, event_scraper)  — args.url, args.rating
"""
import json
import os
import re
from types import SimpleNamespace

from scraping import constants
from scraping import mdx_templates
from scraping import utils
from scraping.event_scraper import EventScraper


def _find_fight(fights, fighter1, fighter2):
    key1 = f"{fighter1} vs. {fighter2}"
    key2 = f"{fighter2} vs. {fighter1}"
    if key1 in fights:
        return fights[key1]
    if key2 in fights:
        return fights[key2]
    for matchup, fight in fights.items():
        if fighter1.lower() in matchup.lower() and fighter2.lower() in matchup.lower():
            return fight
    return None


def _update_json_metadata(event_data, card_id, rating, fights=None, json_path=constants.JSON_PATH):
    event_name = event_data['event_name']

    if 'fight night' in event_name.lower():
        title = "UFC Fight Night"
        subtitle = utils.extract_subtitle(event_name)
    else:
        title_match = re.match(r'(UFC \d+|UFC [^:\-]+)', event_name, re.IGNORECASE)
        if title_match:
            title = title_match.group(1).strip()
            subtitle = utils.extract_subtitle(event_name)
        else:
            title = event_name
            subtitle = None

    new_card = {
        "id": card_id,
        "title": title,
        "subtitle": subtitle,
        "date": event_data['date'],
        "rating": float(rating),
        "poster": f"{card_id.replace('-', '_')}_poster.jpg",
        "location": event_data['location'],
        "eventTime": event_data['date'],
        "fights": fights or {},
    }

    if os.path.exists(json_path):
        with open(json_path, 'r', encoding='utf-8') as f:
            data = json.load(f)
    else:
        data = {"cards": []}

    existing_card = None
    for i, card in enumerate(data['cards']):
        if card['id'] == card_id:
            existing_card = i
            break

    if existing_card is not None:
        print(f"Updating existing card: {card_id}")
        if not fights and data['cards'][existing_card].get('fights'):
            new_card['fights'] = data['cards'][existing_card]['fights']
        data['cards'][existing_card] = new_card
    else:
        print(f"Adding new card: {card_id}")
        data['cards'].insert(0, new_card)

    data['cards'].sort(key=lambda x: x['date'], reverse=True)

    with open(json_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

    print(f"Updated JSON metadata at {json_path}")
    return new_card


def run(args: SimpleNamespace, event_scraper: EventScraper):
    """Scrape event results, update cards.json, and write a recap page skeleton."""
    print("Scraping event data...")
    event_data = event_scraper.scrape_event(args.url, mode='recap')

    print(f"\nEvent: {event_data['event_name']}")
    print(f"Date: {event_data['date']}")
    print(f"Location: {event_data['location']}")
    print(f"Fights found: {len(event_data['fights'])}\n")

    card_id = utils.generate_card_id(event_data['event_name'])
    print(f"Generated card ID: {card_id}\n")

    existing_fights = {}
    if os.path.exists(constants.JSON_PATH):
        with open(constants.JSON_PATH, 'r', encoding='utf-8') as f:
            data = json.load(f)
        for card in data['cards']:
            if card['id'] == card_id:
                existing_fights = card.get('fights', {})
                break

    fights = {}
    for fight in event_data['fights']:
        matchup = f"{fight['fighter1']} vs. {fight['fighter2']}"
        existing = _find_fight(existing_fights, fight['fighter1'], fight['fighter2'])
        prediction = existing['prediction'] if existing else {"winner": "", "method": ""}
        existing_odds = existing.get('odds') if existing else None
        existing_best_odds = existing.get('bestOdds') if existing else None
        method = fight.get('method_of_victory')
        if method and 'draw' in method.lower():
            winner = 'draw'
        elif method and 'no contest' in method.lower():
            winner = 'no contest'
        else:
            winner = fight['fighter1']
        result = {
            "winner": winner,
            "method": method,
            "time": fight['time_of_victory'],
        } if method else None
        entry = {"prediction": prediction, "result": result}
        if existing_odds:
            entry['odds'] = existing_odds
        if existing_best_odds:
            entry['bestOdds'] = existing_best_odds
        fights[matchup] = entry

    _update_json_metadata(event_data, card_id, args.rating, fights)
    print(f"✓ JSON metadata updated")

    recap_path = mdx_templates.write_page(
        'recap', card_id, mdx_templates.recap_template(event_data))

    if recap_path:
        print(f"✓ Recap template generated: {recap_path}")
    print(f"✓ Poster filename: {card_id.replace('-', '_')}_poster.jpg")
    print(f"\n📋 Next steps:")
    print(f"  1. Add poster image to {constants.IMG_DIR}/ if it is not there")
    print(f"  2. Fill in the [Add your event summary here] section")
    print(f"  3. Fill in each [Add your fight recap here] section")
