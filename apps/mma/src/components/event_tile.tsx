/**
 * @fileoverview A card's tile on the index: poster, name, date and rating,
 * linking to one of its pages.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Link} from 'react-router-dom';

import {KIND_LABELS, eventPath} from '../content/registry';
import type {EventKind} from '../content/registry';
import {displayTitle, posterUrl} from '../data/cards';
import type {Card} from '../data/cards';
import {formatDate} from '../data/format';
import {RatingBar} from './rating_bar';

/** Props of EventTile. */
export interface EventTileProps {
  card: Card;
  kind: EventKind;
}

/** A link to the card's page of this kind. */
export function EventTile({card, kind}: EventTileProps) {
  return (
    <Link className="event-tile" to={eventPath(kind, card.id)}>
      <img src={posterUrl(card)} alt={`${displayTitle(card)} poster`} />
      <span className="event-tile-body">
        <span className="event-tile-title">{displayTitle(card)}</span>
        <span className="event-tile-meta">
          {kind === 'preview' ? KIND_LABELS.preview : formatDate(card.date)}
        </span>
        {kind === 'recap' && card.rating !== null && (
          <RatingBar rating={card.rating} />
        )}
      </span>
    </Link>
  );
}
