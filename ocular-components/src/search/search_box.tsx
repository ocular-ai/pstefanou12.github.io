/**
 * @fileoverview A navbar search box over any list of routes; Ctrl+K or /
 * focuses it.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {useEffect, useMemo, useRef, useState} from 'react';
import type {KeyboardEvent as ReactKeyboardEvent} from 'react';
import {useNavigate} from 'react-router-dom';

import {SearchIcon} from '../site/icons';
import {searchEntries} from './search_index';
import type {SearchEntry} from './search_index';

/** How many results the list shows unless told otherwise. */
export const DEFAULT_MAX_RESULTS = 8;
// Keeps the list open for a moment after the input loses focus, so a tap on
// a result still lands. An implementation detail, not a setting.
const BLUR_CLOSE_DELAY_MS = 150;

function isTypingTarget(target: EventTarget | null): boolean {
  return (
    target instanceof HTMLElement &&
    (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
  );
}

/** Props of SearchBox. */
export interface SearchBoxProps {
  /** What can be found; a result opens its entry's route. */
  entries: readonly SearchEntry[];
  /** The input's accessible name, e.g. "Search the docs". */
  label: string;
  /** The most results the list shows; DEFAULT_MAX_RESULTS if omitted. */
  maxResults?: number;
}

/** A search box whose results open the entries matching the query. */
export function SearchBox({
  entries,
  label,
  maxResults = DEFAULT_MAX_RESULTS,
}: SearchBoxProps) {
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [highlighted, setHighlighted] = useState(0);
  const results = useMemo(
    () => searchEntries(entries, query, maxResults),
    [entries, query, maxResults],
  );

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const shortcut =
        (e.key === 'k' && (e.ctrlKey || e.metaKey)) ||
        (e.key === '/' && !isTypingTarget(e.target));
      if (shortcut) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  function go(entry: SearchEntry) {
    navigate(entry.to);
    setQuery('');
    setOpen(false);
    inputRef.current?.blur();
  }

  function onKeyDown(e: ReactKeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlighted(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlighted(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[highlighted]) {
      go(results[highlighted]);
    } else if (e.key === 'Escape') {
      setOpen(false);
      inputRef.current?.blur();
    }
  }

  return (
    <div className="search">
      <SearchIcon />
      <input
        ref={inputRef}
        type="search"
        placeholder="Search"
        aria-label={label}
        value={query}
        onChange={e => {
          setQuery(e.target.value);
          setHighlighted(0);
          setOpen(true);
        }}
        onFocus={() => {
          setOpen(true);
        }}
        onBlur={() => {
          window.setTimeout(() => {
            setOpen(false);
          }, BLUR_CLOSE_DELAY_MS);
        }}
        onKeyDown={onKeyDown}
      />
      <kbd>Ctrl K</kbd>
      {open && query.trim() && (
        <ul className="search-results" role="listbox">
          {results.map((entry, i) => (
            <li key={entry.to} role="option" aria-selected={i === highlighted}>
              <button
                className={i === highlighted ? 'highlighted' : undefined}
                onMouseDown={e => {
                  e.preventDefault();
                  go(entry);
                }}
              >
                <span className="search-title">{entry.title}</span>
                <span className="search-where">{entry.where}</span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="search-empty">Nothing matches “{query}”.</li>
          )}
        </ul>
      )}
    </div>
  );
}
