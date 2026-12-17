import { LINKS } from '../../config';
import { useCountdown } from '../../hooks/useCountdown';
import { useI18n } from '../../i18n/I18nProvider';
import { BrandName } from '../Decorations';
import { LanguageMenu } from '../LanguageSwitcher';

export function TopBar() {
  const { t, rich } = useI18n();
  const { isPromoActive } = useCountdown();

  return (
    <header className="topbar">
      <div className="wrap">
        <a className="brand" href={LINKS.mainSite} aria-label={t('brand_aria')}>
          <BrandName />
        </a>
        <div className="top-right">
          {isPromoActive && (
            <span className="badge">
              <span aria-hidden="true">🎄</span>
              <span>{rich('badge')}</span>
            </span>
          )}
          <LanguageMenu />
        </div>
      </div>
    </header>
  );
}
