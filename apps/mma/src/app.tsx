/**
 * @fileoverview hardcore.MMA's routes: the index, and each card's recap and
 * preview, inside the shared shell.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import {Navigate, Route, Routes} from 'react-router-dom';

import {EventPage} from './components/event_page';
import {Home} from './components/home';
import {MmaShell} from './components/mma_shell';

/** The app: every route inside the shell. */
export function App() {
  return (
    <Routes>
      <Route element={<MmaShell />}>
        <Route index element={<Home />} />
        <Route path="recaps/:id" element={<EventPage kind="recap" />} />
        <Route path="previews/:id" element={<EventPage kind="preview" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
