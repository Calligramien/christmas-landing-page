import { HOME_PATH, LINKS } from '../config';
import { Croissant, Holly, BrandName } from '../components/Decorations';
import { Icon, IconSprite } from '../components/Icon';
import { LanguageRow } from '../components/LanguageSwitcher';
import { SnowCanvas } from '../components/SnowCanvas';
import { I18nProvider, useI18n } from '../i18n/I18nProvider';

function NotFoundContent() {
  const { language, rich } = useI18n();
  // Back to the sales page, in the language the visitor is reading.
  const backLink = language === 'en' ? HOME_PATH : `${HOME_PATH}?lang=${language}`;

  return (
    <>
      <IconSprite />
      <SnowCanvas density={0.35} maxFlakes={60} />
      <header className="nf-header">
        <div className="nf-wrap">
          <a className="brand" href={LINKS.mainSite}><BrandName /></a>
        </div>
      </header>
      <main className="nf-main" id="main">
        <div className="nf-wrap">
          <div className="nf-box">
            <Holly className="nf-holly nf-holly-left" />
            <Holly className="nf-holly nf-holly-right" />
            <p className="nf-code" aria-hidden="true">
              <span>4</span>
              <Croissant className="nf-zero" />
              <span>4</span>
            </p>
            <p className="nf-caption">{rich('nf_caption')}</p>
            <p className="nf-eyebrow">{rich('nf_eyebrow')}</p>
            <h1>{rich('nf_h1')}</h1>
            <p className="nf-lead">{rich('nf_lead')}</p>
            <div className="nf-ctas">
              <a className="btn" id="back" href={backLink} data-umami-event="404-back-to-voucher">
                <span>{rich('nf_back')}</span>
                <Icon name="arrow" className="ico arrow" />
              </a>
              <a className="btn btn-ghost" href={LINKS.mainSite} data-umami-event="404-main-site">{rich('nf_site')}</a>
            </div>
          </div>
        </div>
      </main>
      <footer className="nf-footer">
        <div className="nf-wrap">
          <LanguageRow className="nf-langs" />
        </div>
      </footer>
    </>
  );
}

/** The "page not found" page (404.html), served by GitHub Pages for any unknown address. */
export function NotFoundPage() {
  return (
    <I18nProvider titleKey="nf_title">
      <NotFoundContent />
    </I18nProvider>
  );
}
