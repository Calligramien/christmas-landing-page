import { useSyncExternalStore } from 'react';
import { OFFER_ENDS_AT } from '../config';

/**
 * One single clock for the whole page, ticking once a second while someone is listening.
 * Both countdowns, the badges and the prices read it, so they always agree to the second.
 */
const listeners = new Set<() => void>();
let timer: number | undefined;
let now = Date.now();

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (timer === undefined) {
    now = Date.now();
    timer = window.setInterval(() => {
      now = Date.now();
      listeners.forEach((notify) => notify());
      if (now >= OFFER_ENDS_AT) stop(); // nothing left to count
    }, 1000);
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) stop();
  };
}

function stop() {
  window.clearInterval(timer);
  timer = undefined;
}

const getSnapshot = () => now;
/** When the page is pre-built, the offer is shown as running. */
const getServerSnapshot = () => 0;

export type TimeLeft = { days: string; hours: string; minutes: string; seconds: string };

const twoDigits = (value: number) => String(value).padStart(2, '0');

function splitTime(milliseconds: number): TimeLeft {
  const total = Math.max(0, Math.floor(milliseconds / 1000));
  return {
    days: twoDigits(Math.floor(total / 86400)),
    hours: twoDigits(Math.floor((total % 86400) / 3600)),
    minutes: twoDigits(Math.floor((total % 3600) / 60)),
    seconds: twoDigits(total % 60),
  };
}

/** Time left before the end of the Christmas price, and whether the offer is still running. */
export function useCountdown(): { timeLeft: TimeLeft | null; isPromoActive: boolean } {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (current === 0) return { timeLeft: null, isPromoActive: true }; // pre-built page, before the first tick
  const remaining = OFFER_ENDS_AT - current;
  return { timeLeft: splitTime(remaining), isPromoActive: remaining > 0 };
}
