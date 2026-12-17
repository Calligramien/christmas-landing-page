import { en } from './locales/en';
import type { Language } from './languages';
import type { Messages } from './types';

/**
 * English is built into the page. Every other language is a separate small file,
 * downloaded only by the visitors who need it (Vite splits them automatically).
 */
const loaders: Record<Exclude<Language, 'en'>, () => Promise<Messages>> = {
  fr: () => import('./locales/fr').then((module) => module.fr),
  de: () => import('./locales/de').then((module) => module.de),
  es: () => import('./locales/es').then((module) => module.es),
  it: () => import('./locales/it').then((module) => module.it),
  pl: () => import('./locales/pl').then((module) => module.pl),
  ru: () => import('./locales/ru').then((module) => module.ru),
  uk: () => import('./locales/uk').then((module) => module.uk),
  'zh-Hans': () => import('./locales/zh-hans').then((module) => module.zhHans),
  'zh-Hant': () => import('./locales/zh-hant').then((module) => module.zhHant),
  ja: () => import('./locales/ja').then((module) => module.ja),
  ko: () => import('./locales/ko').then((module) => module.ko),
};

export const englishMessages: Messages = en;

export function loadMessages(language: Language): Promise<Messages> {
  return language === 'en' ? Promise.resolve(en) : loaders[language]();
}
