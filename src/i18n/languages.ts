/**
 * The languages of the page.
 * To add one: add it here, add its file in ./locales, add its loader in ./loadMessages.ts,
 * and add its code to the list at the top of src/boot/boot.js.
 */
export const LANGUAGES = [
  { code: 'en', name: 'English', short: 'EN', htmlLang: 'en-GB' },
  { code: 'fr', name: 'Français', short: 'FR', htmlLang: 'fr' },
  { code: 'de', name: 'Deutsch', short: 'DE', htmlLang: 'de' },
  { code: 'es', name: 'Español', short: 'ES', htmlLang: 'es' },
  { code: 'it', name: 'Italiano', short: 'IT', htmlLang: 'it' },
  { code: 'pl', name: 'Polski', short: 'PL', htmlLang: 'pl' },
  { code: 'ru', name: 'Русский', short: 'RU', htmlLang: 'ru' },
  { code: 'uk', name: 'Українська', short: 'UA', htmlLang: 'uk' },
  { code: 'zh-Hans', name: '简体中文', short: '简', htmlLang: 'zh-Hans' },
  { code: 'zh-Hant', name: '繁體中文', short: '繁', htmlLang: 'zh-Hant' },
  { code: 'ja', name: '日本語', short: '日', htmlLang: 'ja' },
  { code: 'ko', name: '한국어', short: '한', htmlLang: 'ko' },
] as const;

export type Language = (typeof LANGUAGES)[number]['code'];

export const DEFAULT_LANGUAGE: Language = 'en';

export function getLanguageInfo(language: Language) {
  return LANGUAGES.find((entry) => entry.code === language) ?? LANGUAGES[0];
}

/**
 * Turns any language tag ("fr-CA", "zh-TW", "pt-BR"...) into one of our languages, or null.
 * Same rules as boot.js: Chinese from Taiwan, Hong Kong or Macau gets Traditional characters.
 */
export function toLanguage(tag: string | null | undefined): Language | null {
  if (!tag) return null;
  const lower = tag.toLowerCase();
  if (lower.startsWith('zh')) return /hant|tw|hk|mo/.test(lower) ? 'zh-Hant' : 'zh-Hans';
  const base = lower.split('-')[0];
  return LANGUAGES.some((entry) => entry.code === base) ? (base as Language) : null;
}
