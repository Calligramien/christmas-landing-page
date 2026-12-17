import { LINKS } from '../../config';
import { useI18n } from '../../i18n/I18nProvider';
import { BrandName } from '../Decorations';
import { LanguageRow } from '../LanguageSwitcher';

export function Footer() {
  const { t, rich } = useI18n();
  const year = 2026;
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <a className="brand" href={LINKS.mainSite}><BrandName /></a>
          <p className="footer-tagline">{rich('footer_tagline')}</p>
        </div>
        <nav aria-label={t('nav_footer')}>
          <ul>
            <li><a className="link" href={LINKS.mainSite}>{rich('f_main')}</a></li>
            <li><a className="link" href={LINKS.threads} rel="me noopener" target="_blank">{rich('f_threads')}</a></li>
            <li><a className="link" href={LINKS.terms}>{rich('f_terms')}</a></li>
            <li><a className="link" href={LINKS.privacy}>{rich('f_privacy')}</a></li>
            <li><a className="link" href={LINKS.legalNotice}>{rich('f_legal')}</a></li>
          </ul>
        </nav>
        <LanguageRow />
        <p className="footer-legal">
          © {year} Learn French with Damien
          <br />
          <span className="footer-credit">{rich('f_music')}</span>
        </p>
      </div>
    </footer>
  );
}
