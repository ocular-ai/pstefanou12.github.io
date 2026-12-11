/**
 * @fileoverview A card's rating out of 10: a bar colored by its band, the
 * score, and the band's icon.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {RATING_ICONS, ratingBand} from '../data/betting';

/** Props of RatingBar and RatingIcon. */
export interface RatingBarProps {
  rating: number;
}

/** The band's icon, e.g. a flame for a great card. */
export function RatingIcon({rating}: RatingBarProps) {
  const {icon, label} = RATING_ICONS[ratingBand(rating)];
  return (
    <span className="rating-icon" role="img" aria-label={label} title={label}>
      {icon}
    </span>
  );
}

/** The rating as a bar filled to rating/10, colored by its band. */
export function RatingBar({rating}: RatingBarProps) {
  return (
    <div className={`rating rating-${ratingBand(rating)}`}>
      <div
        className="rating-bar"
        role="meter"
        aria-label="Rating"
        aria-valuemin={0}
        aria-valuemax={10}
        aria-valuenow={rating}
      >
        <div className="rating-fill" style={{width: `${rating * 10}%`}} />
      </div>
      <span className="rating-score">{rating.toFixed(1)}</span>
      <RatingIcon rating={rating} />
    </div>
  );
}
