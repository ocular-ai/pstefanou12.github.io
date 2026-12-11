/**
 * @fileoverview A fight's section on an event page: in a recap, its result
 * and how the pick fared; in a preview, the pick and its reasoning. Results
 * and picks come from cards.json; older cards without fight data pass them
 * as props.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {SectionHeading} from 'ocular-components';
import {createContext, useContext} from 'react';
import type {ReactNode} from 'react';

import {isPickCorrect} from '../data/betting';
import type {FightResult, Prediction} from '../data/cards';
import {useEventCard} from './event_context';

/** A heading's id: "Kauê Fernandes vs. X" becomes "kaue-fernandes-vs-x". */
export function slugify(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function describeResult(result: FightResult): string {
  return result.time ? `${result.method} at ${result.time}` : result.method;
}

/** Props of Fight. */
export interface FightProps {
  /** The fight's key in cards.json, "A vs. B". */
  bout: string;
  /** The heading, when it differs from the bout, e.g. "A(c) vs. B". */
  title?: string;
  /** The result as written, for cards without fight data. */
  result?: string;
  children?: ReactNode;
}

/** A recap's fight: heading, result, the pick marked right or wrong, prose. */
export function Fight({bout, title, result, children}: FightProps) {
  const fight = useEventCard().fights?.[bout];
  const heading = title ?? bout;
  const resultText = fight?.result ? describeResult(fight.result) : result;
  const prediction = fight?.prediction;
  const correct = prediction ? isPickCorrect(prediction, fight?.result) : false;
  return (
    <section className="fight">
      <SectionHeading level={3} id={slugify(heading)}>
        {heading}
      </SectionHeading>
      {resultText && (
        <p className="fight-result">
          <strong>Result:</strong> {resultText}
        </p>
      )}
      {prediction?.winner && (
        <p className={`fight-prediction ${correct ? 'correct' : 'incorrect'}`}>
          <strong>Prediction:</strong> {prediction.winner}
          {prediction.method && ` via ${prediction.method}`}{' '}
          <span aria-label={correct ? 'correct' : 'incorrect'}>
            {correct ? '✓' : '✗'}
          </span>
        </p>
      )}
      {children}
    </section>
  );
}

const PickContext = createContext<Prediction | null>(null);

/** Props of FightPreview. */
export interface FightPreviewProps {
  /** The fight's key in cards.json, "A vs. B". */
  bout: string;
  /** The heading, when it differs from the bout. */
  title?: string;
  /** The pick, for cards without fight data; "" when none was made. */
  pick?: string;
  /** How the pick wins, for cards without fight data. */
  method?: string;
  /** The fight's context, then a <Reasoning> block. */
  children?: ReactNode;
}

/** A preview's fight: heading, context, and (in <Reasoning>) the pick. */
export function FightPreview({
  bout,
  title,
  pick,
  method,
  children,
}: FightPreviewProps) {
  const stored = useEventCard().fights?.[bout]?.prediction;
  const prediction: Prediction | null = stored?.winner
    ? stored
    : pick
      ? {winner: pick, method: method ?? ''}
      : null;
  // pick="" (no pick made) leaves Reasoning without a pick line.
  const heading = title ?? bout;
  return (
    <PickContext.Provider value={prediction}>
      <section className="fight">
        <SectionHeading level={3} id={slugify(heading)}>
          {heading}
        </SectionHeading>
        {children}
      </section>
    </PickContext.Provider>
  );
}

/** Props of Reasoning. */
export interface ReasoningProps {
  children?: ReactNode;
}

/** The pick, its method, and why; inside a FightPreview. */
export function Reasoning({children}: ReasoningProps) {
  const prediction = useContext(PickContext);
  return (
    <div className="pick">
      {prediction && (
        <p className="pick-winner">
          <strong>Pick:</strong> {prediction.winner}
        </p>
      )}
      {prediction?.method && (
        <p className="pick-method">
          <strong>Method:</strong> {prediction.method}
        </p>
      )}
      {children}
    </div>
  );
}
