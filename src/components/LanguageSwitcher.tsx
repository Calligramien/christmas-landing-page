import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import { getLanguageInfo, LANGUAGES } from '../i18n/languages';
import { Icon } from './Icon';

/** Drop-down language menu of the top bar, fully usable with the keyboard. */
export function LanguageMenu() {
  const { language, setLanguage, t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);
  const current = getLanguageInfo(language);

  // When it opens, focus the current language straight away (before the next key press).
  useLayoutEffect(() => {
    if (!open) return;
    const items = menuButtons(menu.current);
    (items.find((item) => item.getAttribute('aria-current') === 'true') ?? items[0])?.focus();
  }, [open]);

  // Close on any click outside.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const items = menuButtons(menu.current);
    const index = items.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      items[(index + step + items.length) % items.length]?.focus();
    } else if (event.key === 'Tab') setOpen(false);
  };

  return (
    <div className="lang" ref={wrapper}>
      <button
        ref={toggle}
        className="lang-btn"
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls="lang-menu"
        onClick={() => setOpen((value) => !value)}
        onKeyDown={(event) => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <Icon name="globe" />
        <span className="lang-current" aria-hidden="true">{current.name}</span>
        <span className="lang-short" aria-hidden="true">{current.short}</span>
        <span className="sr-only">{t('lang_label')}</span>
        <svg className="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </button>
      <ul className="lang-menu" id="lang-menu" ref={menu} hidden={!open} onKeyDown={onMenuKeyDown}>
        {LANGUAGES.map((entry) => (
          <li key={entry.code}>
            <button
              type="button"
              lang={entry.htmlLang}
              aria-current={entry.code === language}
              onClick={() => {
                setLanguage(entry.code);
                close();
              }}
            >
              {entry.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** The same choice as a simple row of buttons (footers of both pages). */
export function LanguageRow({ className = 'lang-foot' }: { className?: string }) {
  const { language, setLanguage, t } = useI18n();
  return (
    <div className={className} role="group" aria-label={t('lang_group')}>
      {LANGUAGES.map((entry) => (
        <button
          key={entry.code}
          type="button"
          lang={entry.htmlLang}
          aria-current={entry.code === language}
          onClick={() => setLanguage(entry.code)}
        >
          {entry.name}
        </button>
      ))}
    </div>
  );
}

function menuButtons(menu: HTMLUListElement | null): HTMLButtonElement[] {
  return menu ? Array.from(menu.querySelectorAll('button')) : [];
}
