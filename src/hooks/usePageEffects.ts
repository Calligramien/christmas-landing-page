import { useEffect } from 'react';

/**
 * Fades sections in as they scroll into view.
 * Any element with the "reveal" class takes part; one observer watches them all.
 * Without JavaScript nothing is hidden (the styles only apply when <html> has the "js" class).
 */
export function useScrollReveal(): void {
  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('in'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
}

/**
 * When someone copies a long passage (more than a short phrase or the email address),
 * the link to the page is added to what they paste, with a copyright line.
 * Copying stays possible: this only credits the source.
 */
export function useCopyAttribution(): void {
  useEffect(() => {
    const onCopy = (event: ClipboardEvent) => {
      const selection = String(window.getSelection() ?? '');
      if (selection.length < 120 || !event.clipboardData) return;
      const pageUrl = window.location.origin + window.location.pathname;
      event.clipboardData.setData('text/plain', `${selection}\n\n© Learn French with Damien, ${pageUrl}`);
      event.preventDefault();
    };
    document.addEventListener('copy', onCopy);
    return () => document.removeEventListener('copy', onCopy);
  }, []);
}
