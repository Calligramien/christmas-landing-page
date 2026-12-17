/**
 * Used only at build time, by scripts/prerender.mjs: turns each page into finished HTML,
 * so visitors (and search engines) see the content immediately, before any JavaScript runs.
 */
import { renderToString } from 'react-dom/server';
import { NotFoundPage } from './pages/NotFoundPage';
import { SalesPage } from './pages/SalesPage';

export function renderSalesPage(): string {
  return renderToString(<SalesPage />);
}

export function renderNotFoundPage(): string {
  return renderToString(<NotFoundPage />);
}
