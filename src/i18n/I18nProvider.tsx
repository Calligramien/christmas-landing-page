import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGE_STORAGE_KEY } from '../config';
import { trackEvent } from '../lib/analytics';
import { loadLanguageFonts } from '../lib/fonts';
import { writeStorage } from '../lib/storage';
import { DEFAULT_LANGUAGE, getLanguageInfo, toLanguage, type Language } from './languages';
import { englishMessages, loadMessages } from './loadMessages';
import { RichText, toPlainText } from './RichText';
import type { MessageKey, Messages } from './types';

type I18nContextValue = {
  language: Language;
  /** Plain text, for attributes (aria-label, alt, title...). */
  t: (key: MessageKey) => string;
  /** Text with its emphasis, links and line breaks, for visible content. */
  rich: (key: MessageKey) => ReactNode;
  setLanguage: (language: Language) => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

type I18nProviderProps = {
  children: ReactNode;
  /** Optional page title and description keys, updated in the <head> when the language changes. */
  titleKey?: MessageKey;
  descriptionKey?: MessageKey;
};

/**
 * How the language is chosen:
 * 1. The page is pre-built in English (fast, and what search engines read first).
 * 2. src/boot/boot.js runs before anything is shown and picks the visitor's language
 *    (?lang= in the link, then their previous choice, then their browser languages, else English).
 *    If it is not English, the page stays invisible for an instant (see "i18n-pending" in base.css).
 * 3. Here, the matching language file is loaded and the page switches to it, then becomes visible.
 */
export function I18nProvider({ children, titleKey, descriptionKey }: I18nProviderProps) {
  const [language, setLanguageState] = useState<Language>(DEFAULT_LANGUAGE);
  const [messages, setMessages] = useState<Messages>(englishMessages);

  const switchTo = useCallback(async (next: Language) => {
    loadLanguageFonts(next);
    try {
      const loaded = await loadMessages(next);
      setMessages(loaded);
      setLanguageState(next);
    } finally {
      // Whatever happens (even a network error), the page must become visible.
      document.documentElement.removeAttribute('data-i18n-pending');
    }
  }, []);

  // Language picked by boot.js before the page appeared.
  useEffect(() => {
    const detected = toLanguage(document.documentElement.dataset.lang) ?? DEFAULT_LANGUAGE;
    if (detected === DEFAULT_LANGUAGE) document.documentElement.removeAttribute('data-i18n-pending');
    else void switchTo(detected);
  }, [switchTo]);

  // Keep <html lang>, the tab title and the description in sync with the language.
  useEffect(() => {
    document.documentElement.lang = getLanguageInfo(language).htmlLang;
    if (titleKey) document.title = toPlainText(messages[titleKey]);
    if (descriptionKey) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', toPlainText(messages[descriptionKey]));
    }
  }, [language, messages, titleKey, descriptionKey]);

  // A choice made by the visitor: remembered, and kept in the address so the link can be shared.
  const setLanguage = useCallback(
    (next: Language) => {
      writeStorage(LANGUAGE_STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (next === DEFAULT_LANGUAGE) url.searchParams.delete('lang');
      else url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url);
      trackEvent('language-change', { language: next });
      void switchTo(next);
    },
    [switchTo],
  );

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      t: (key) => toPlainText(messages[key]),
      rich: (key) => <RichText text={messages[key]} />,
      setLanguage,
    }),
    [language, messages, setLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside <I18nProvider>.');
  return context;
}
