/**
 * @fileoverview The card an event page is about, for the MDX components
 * inside it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {createContext, useContext} from 'react';

import type {Card} from '../data/cards';

/** The card of the event page being rendered. */
export const EventContext = createContext<Card | null>(null);

/** Returns the page's card; components using it render only on event pages. */
export function useEventCard(): Card {
  const card = useContext(EventContext);
  if (!card) throw new Error('An event component rendered outside an event.');
  return card;
}
