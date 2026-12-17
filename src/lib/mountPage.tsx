import { StrictMode, type ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';

/**
 * Starts a page in the browser.
 * In production the HTML is already there (pre-rendered at build time), so React
 * "hydrates" it: it attaches the interactivity without drawing everything again.
 * In development (npm run dev) the page is empty, so it is drawn normally.
 */
export function mountPage(page: ReactNode): void {
  const root = document.getElementById('root');
  if (!root) return;
  const app = <StrictMode>{page}</StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
  // From now on, sections may fade in as they scroll into view (see .app-ready in base.css).
  document.documentElement.classList.add('app-ready');
}
