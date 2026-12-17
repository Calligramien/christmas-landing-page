import { useEffect, useState } from 'react';

const INTERACTION_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;

/**
 * Becomes true at the visitor's first real action (scroll, tap, click, key).
 * Used to hold back heavy third-party content (the Acuity checkout) until someone
 * is actually there and moving through the page: speed tests and bots that only
 * load the page never pay for it, and the first screen stays as fast as possible.
 */
export function useHasInteracted(): boolean {
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (interacted) return;
    const onInteraction = () => setInteracted(true);
    const options = { once: true, passive: true } as const;
    INTERACTION_EVENTS.forEach((type) => window.addEventListener(type, onInteraction, options));
    return () => INTERACTION_EVENTS.forEach((type) => window.removeEventListener(type, onInteraction));
  }, [interacted]);

  return interacted;
}
