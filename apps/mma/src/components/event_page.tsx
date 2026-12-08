/**
 * @fileoverview A card's recap or preview: header from cards.json, then its
 * MDX page, with "On this page" beside it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {MdxBody, OnThisPage} from 'ocular-components';
import {useEffect} from 'react';
import {Link, Navigate, useParams} from 'react-router-dom';

import {KIND_LABELS, PAGES, eventPath, hasPage} from '../content/registry';
import type {EventKind} from '../content/registry';
import {pickScore} from '../data/betting';
import {cardById, displayTitle, posterUrl} from '../data/cards';
import type {Card} from '../data/cards';
import {formatDate} from '../data/format';
import {EventContext} from './event_context';
import {MDX_COMPONENTS} from './mdx_components';
import {RatingBar} from './rating_bar';

/** The page's heading: "UFC 330 Recap", "UFC Fight Night Preview: A vs. B". */
export function eventHeading(card: Card, kind: EventKind): string {
  const label = KIND_LABELS[kind];
  if (kind === 'recap') return `${displayTitle(card)} ${label}`;
  return card.subtitle
    ? `${card.title} ${label}: ${card.subtitle}`
    : `${card.title} ${label}`;
}

function EventHeader({card, kind}: {card: Card; kind: EventKind}) {
  const other: EventKind = kind === 'recap' ? 'preview' : 'recap';
  const score = pickScore(card);
  return (
    <header className="event-header">
      <img className="event-poster" src={posterUrl(card)} alt="" />
      <div>
        <h1>{eventHeading(card, kind)}</h1>
        <p className="event-meta">
          {card.eventTime && card.location
            ? `${card.eventTime} · ${card.location}`
            : formatDate(card.date)}
        </p>
        {kind === 'recap' && card.rating !== null && (
          <RatingBar rating={card.rating} />
        )}
        {kind === 'recap' && score.total > 0 && (
          <p className="pick-score">
            Picks: <strong>{`${score.correct}/${score.total}`}</strong>
          </p>
        )}
        {hasPage(other, card.id) && (
          <Link className="button" to={eventPath(other, card.id)}>
            Read the {KIND_LABELS[other].toLowerCase()}
          </Link>
        )}
      </div>
    </header>
  );
}

/** Props of EventPage. */
export interface EventPageProps {
  kind: EventKind;
}

/** The routed page for /recaps/:id or /previews/:id. */
export function EventPage({kind}: EventPageProps) {
  const {id = ''} = useParams();
  const card = cardById(id);
  const load = PAGES[kind][id];

  useEffect(() => {
    if (card) document.title = `${eventHeading(card, kind)} · hardcore.MMA`;
  }, [card, kind]);

  if (!card || !load) return <Navigate to="/" replace />;
  return (
    <div className="event-layout">
      <article className="page prose">
        <EventHeader card={card} kind={kind} />
        <EventContext.Provider value={card}>
          <MdxBody key={id} load={load} components={MDX_COMPONENTS} />
        </EventContext.Provider>
      </article>
      <OnThisPage />
    </div>
  );
}
