/**
 * @fileoverview A card's tile on the index: poster, name, date and rating,
 * linking to its recap (or preview), with a link to its preview too.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Link} from 'react-router-dom';

import {eventPath, hasPage} from '../content/registry';
import {displayTitle, posterUrl} from '../data/cards';
import type {Card} from '../data/cards';
import {formatDate} from '../data/format';
import {RatingBar} from './rating_bar';

/** Props of EventTile. */
export interface EventTileProps {
  card: Card;
}

/**
 * One tile per card. The title links its recap, or its preview before the
 * card has a recap, and stretches over the tile; a card with both pages
 * also links its preview.
 */
export function EventTile({card}: EventTileProps) {
  const recap = hasPage('recap', card.id);
  const preview = hasPage('preview', card.id);
  const title = displayTitle(card);
  return (
    <article className="event-tile">
      <img src={posterUrl(card)} alt={`${title} poster`} loading="lazy" />
      <div className="event-tile-body">
        <Link
          className="event-tile-title"
          to={eventPath(recap ? 'recap' : 'preview', card.id)}
        >
          {title}
        </Link>
        <span className="event-tile-meta">{formatDate(card.date)}</span>
        {recap && card.rating !== null && <RatingBar rating={card.rating} />}
        {recap && preview && (
          <Link
            className="event-tile-preview"
            to={eventPath('preview', card.id)}
          >
            Read the preview
          </Link>
        )}
      </div>
    </article>
  );
}
