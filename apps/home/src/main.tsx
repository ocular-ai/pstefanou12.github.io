/**
 * @fileoverview Mounts the homepage. The shared navbar links with the
 * router, so the page has one, though it has a single route.
 * Copyright 2026 Delphi Tech. All Rights Reserved.
 * Author: pstefanou12@
 */

import 'ocular-styles';
import './styles/home.css';

import React from 'react';
import ReactDOM from 'react-dom/client';
import {HashRouter} from 'react-router-dom';

import {App} from './app';

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root element.');

ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <HashRouter future={{v7_startTransition: true, v7_relativeSplatPath: true}}>
      <App />
    </HashRouter>
  </React.StrictMode>,
);
