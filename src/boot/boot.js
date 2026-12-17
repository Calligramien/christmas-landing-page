/*
 * BOOT SCRIPT
 * Inlined at the top of every page at build time (see vite.config.ts) and run before
 * anything is drawn. It is tiny on purpose and written in plain JavaScript.
 *
 * 1. Marks the page as having JavaScript (enables the gentle reveal animations).
 * 2. Picks the language: ?lang= in the link, then the visitor's previous choice,
 *    then their browser languages, otherwise English. If it is not English, the page
 *    stays hidden for an instant until the translation is in place (no English flash).
 * 3. Adds the canonical and language links that search engines use (sales page only).
 *
 * Keep the language codes below in sync with src/i18n/languages.ts.
 */
(function () {
  var CODES = ['en', 'fr', 'de', 'es', 'it', 'pl', 'ru', 'uk', 'zh-Hans', 'zh-Hant', 'ja', 'ko'];
  var STORAGE_KEY = 'lfwd-lang';
  var root = document.documentElement;
  root.classList.add('js');

  function toLanguage(tag) {
    if (!tag) return null;
    var lower = String(tag).toLowerCase();
    if (lower.indexOf('zh') === 0) return /hant|tw|hk|mo/.test(lower) ? 'zh-Hant' : 'zh-Hans';
    var base = lower.split('-')[0];
    return CODES.indexOf(base) > -1 ? base : null;
  }

  function detect() {
    var fromLink = null;
    try { fromLink = toLanguage(new URLSearchParams(location.search).get('lang')); } catch (e) {}
    if (fromLink) return fromLink;
    try { var saved = toLanguage(localStorage.getItem(STORAGE_KEY)); if (saved) return saved; } catch (e) {}
    var list = navigator.languages || [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) { var match = toLanguage(list[i]); if (match) return match; }
    return 'en';
  }

  var language = detect();
  root.setAttribute('data-lang', language);
  if (language !== 'en') root.setAttribute('data-i18n-pending', '');

  if (root.getAttribute('data-page') === 'sales' && /^https?:/.test(location.protocol)) {
    var base = location.origin + location.pathname;
    var addLink = function (rel, href, hreflang) {
      var link = document.createElement('link');
      link.rel = rel; link.href = href;
      if (hreflang) link.hreflang = hreflang;
      document.head.appendChild(link);
    };
    addLink('canonical', base);
    for (var j = 0; j < CODES.length; j++) addLink('alternate', base + '?lang=' + CODES[j], CODES[j]);
    addLink('alternate', base, 'x-default');
  }
})();
