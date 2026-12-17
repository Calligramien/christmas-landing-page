import type { en } from './locales/en';

/** Every text of the page has a key, for example "hero_h1". The English file is the reference. */
export type MessageKey = keyof typeof en;

/** A full translation: one text per key. TypeScript refuses a language file with a missing key. */
export type Messages = Record<MessageKey, string>;
