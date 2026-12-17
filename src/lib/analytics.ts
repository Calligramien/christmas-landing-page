/**
 * Umami analytics (cookie free, GDPR friendly, no consent banner needed).
 *
 * The tracker script is added to the page at build time only when VITE_UMAMI_WEBSITE_ID is set
 * (see scripts/prerender.mjs). Clicks on elements with a data-umami-event attribute are
 * recorded automatically. For anything else, call trackEvent().
 */
type Umami = { track: (event: string, data?: Record<string, string | number>) => void };

declare global {
  interface Window {
    umami?: Umami;
  }
}

export function trackEvent(event: string, data?: Record<string, string | number>): void {
  window.umami?.track(event, data);
}
