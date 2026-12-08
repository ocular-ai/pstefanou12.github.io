/**
 * @fileoverview A card's rating out of 10, as a colored bar and score.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {ratingBand} from '../data/betting';

/** Props of RatingBar. */
export interface RatingBarProps {
  rating: number;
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
    </div>
  );
}
