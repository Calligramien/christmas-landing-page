import type { Language } from '../i18n/languages';

/**
 * Chinese, Japanese and Korean fonts.
 *
 * These fonts are huge, so they are split into small slices by their authors and served by
 * jsDelivr: the browser downloads only the slices that contain the characters on screen.
 * They are requested only when the page is shown in one of these languages.
 *
 * Every file is pinned to an exact version and protected by Subresource Integrity:
 * if a single byte changed on the CDN, the browser would refuse it.
 *
 * (Latin and Cyrillic fonts are hosted with the site, see src/styles/fonts.css.)
 */
const CDN = 'https://cdn.jsdelivr.net/npm/';

const FONT_STYLESHEETS: Partial<Record<Language, Array<{ path: string; integrity: string }>>> = {
  'zh-Hans': [
    { path: 'lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css', integrity: 'sha384-usAwS4GuP3EymPRjfL7yc7ZFZZl45NeR7Lbl/krLMVINoRHVKYgQG/6WTGXNyNOH' },
    { path: 'lxgw-wenkai-webfont@1.7.0/lxgwwenkai-bold.css', integrity: 'sha384-wvyC9BCHtJEZ8WmLkhXV9p66P71K/TY9GjKAotcuTWdws6Bxynnh1tNPyc5+N9yA' },
  ],
  'zh-Hant': [
    { path: 'lxgw-wenkai-tc-webfont@1.2.0/lxgwwenkaitc-regular.css', integrity: 'sha384-P54Z2WbOPpCAmnfkTdV+WKHrPI5Jk0E6ymsA78YbNiD6Kzp+CclgPrqTfxFRsxpW' },
    { path: 'lxgw-wenkai-tc-webfont@1.2.0/lxgwwenkaitc-bold.css', integrity: 'sha384-/pPU/BwEehJr2M4vUobuT0OImNzQMwX95zSiFdBAoDYf7BEfwPm4/keRZCCU7abu' },
  ],
  ja: [
    { path: '@fontsource/zen-maru-gothic@5.3.2/japanese-400.css', integrity: 'sha384-SLZ8CKfdtaTTSRY5lDbOL4BEs8zFxWjt16Gp1RAJFkKu+9e0AC6n8gnte7yy2/H/' },
    { path: '@fontsource/zen-maru-gothic@5.3.2/japanese-700.css', integrity: 'sha384-VfLuKN0/o1LMsQQyYlO4eUu/yOOb7p/u3wg7Mrg9tqjdmKj/aYTn+v3mplKyWsLx' },
    { path: '@fontsource/kiwi-maru@5.3.2/japanese-500.css', integrity: 'sha384-u7vJcZKhoxtbx9rOSDWrIvcX3Mv0f8JZeTg/E0jHSWvH9opaWI1zyHJVDINgZOIL' },
  ],
  ko: [
    { path: '@fontsource/gowun-dodum@5.3.1/korean-400.css', integrity: 'sha384-XJb4u3dDt7KfbRYMH6RLKz5LcRd6dbYoQpHhUAvLGHt/KVUuBieAZypbvsS2K2Oh' },
    { path: '@fontsource/gowun-batang@5.3.1/korean-700.css', integrity: 'sha384-UsP9hhwZZProtTQnPyB4P6cRc1icdaLLgxnhUwPROGHUAinXGYGWpzQEYpxrmbFx' },
  ],
};

const requested = new Set<Language>();

export function loadLanguageFonts(language: Language): void {
  const stylesheets = FONT_STYLESHEETS[language];
  if (!stylesheets || requested.has(language)) return;
  requested.add(language);
  for (const { path, integrity } of stylesheets) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = CDN + path;
    link.integrity = integrity;
    link.crossOrigin = 'anonymous';
    document.head.appendChild(link);
  }
}
