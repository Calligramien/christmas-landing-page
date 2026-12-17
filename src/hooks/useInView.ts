import { useEffect, useState, type RefObject } from 'react';

type Options = IntersectionObserverInit & {
  /** Stop watching once the element has been seen (for one-off things such as lazy loading). */
  once?: boolean;
  /** Value before the first measurement. */
  initial?: boolean;
};

/**
 * Tells whether an element is on screen, using IntersectionObserver:
 * no scroll listener, so it costs nothing while scrolling.
 */
export function useInView(ref: RefObject<Element | null>, { once = false, initial = false, ...observerOptions }: Options = {}) {
  const [inView, setInView] = useState(initial);
  const { root, rootMargin, threshold } = observerOptions;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
      if (entry.isIntersecting && once) observer.disconnect();
    }, { root, rootMargin, threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, once, root, rootMargin, threshold]);

  return inView;
}
