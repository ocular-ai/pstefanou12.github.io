"""
Constants — shared configuration values for the scraping package.

Paths are relative to the repository root, where the scrapers run from.
"""
TAPOLOGY_BASE = 'https://www.tapology.com'
HEADERS = {
    'User-Agent': (
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
        'AppleWebKit/537.36 (KHTML, like Gecko) '
        'Chrome/120.0.0.0 Safari/537.36'
    )
}
REQUEST_DELAY = 1.2  # seconds between fighter profile fetches

FIGHTODDS_GQL = 'https://api.fightodds.io/gql'
GROUND_TRUTH_BOOK = 'DraftKings'

APP_DIR = './apps/mma'
JSON_PATH = f'{APP_DIR}/src/data/cards.json'
CONTENT_DIR = f'{APP_DIR}/src/content'
IMG_DIR = f'{APP_DIR}/public/img'
NOTES_DIR = f'{APP_DIR}/notes'

PLATFORMS = [
    'BetOnline', 'Bovada', 'MyBookie', 'BetUS', 'Bet105', 'BookMaker',
    'DraftKings', 'FanDuel', '4Cx', 'BetAnything', 'Circa', 'BetRivers',
    'HardRocketBet', 'BetMGM', 'Caesars', 'Jazz', 'Polymarket', 'Pinnacle',
    'Betway', 'Stake', 'Cloudbet', '4casters', 'SXBet',
]

WEIGHT_CLASS = {
    115: 'Strawweight',
    125: 'Flyweight',
    135: 'Bantamweight',
    145: 'Featherweight',
    155: 'Lightweight',
    170: 'Welterweight',
    185: 'Middleweight',
    205: 'Light Heavyweight',
    265: 'Heavyweight',
}

STATUS_MAP = {
    'win':        'Win',
    'loss':       'Loss',
    'draw':       'Draw',
    'nc':         'NC',
    'no_contest': 'NC',
}
