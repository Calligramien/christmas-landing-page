import { ASSETS } from '../../config';
import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';
import { Holly } from '../Decorations';

type PolaroidProps = { className: string; src: string; alt: MessageKey; caption: MessageKey };

/** A small instant photo with a piece of tape on top. */
function Polaroid({ className, src, alt, caption }: PolaroidProps) {
  const { t, rich } = useI18n();
  return (
    <figure className={`polaroid ${className}`}>
      <img src={src} alt={t(alt)} width={420} height={420} loading="lazy" decoding="async" />
      <figcaption>{rich(caption)}</figcaption>
    </figure>
  );
}

const FACTS: Array<{ emoji: string; text: MessageKey }> = [
  { emoji: '📖', text: 'fact1' },
  { emoji: '📈', text: 'fact2' },
  { emoji: '🌍', text: 'fact3' },
  { emoji: '🏮', text: 'fact4' },
  { emoji: '💼', text: 'fact5' },
];

export function AboutSection() {
  const { t, rich } = useI18n();
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="duo reveal">
          <Polaroid className="p1" src={ASSETS.photoDamien} alt="alt_damien" caption="pol1" />
          <Polaroid className="p2" src={ASSETS.photoSaiyuki} alt="alt_saiyuki" caption="pol2" />
          <Holly className="duo-holly" />
        </div>
        <div className="about-text reveal d1">
          <p className="eyebrow">{rich('about_eyebrow')}</p>
          <h2 id="about-title">{rich('about_h2')}</h2>
          <p>{rich('about_p1')}</p>
          <p>{rich('about_p2')}</p>
          <p>{rich('about_p3')}</p>
          <p>{rich('about_p4')}</p>
          <p className="signature" lang="fr">À très bientôt, Damien</p>
          <ul className="facts" aria-label={t('facts_aria')}>
            {FACTS.map(({ emoji, text }) => (
              <li key={text}>
                <span aria-hidden="true">{emoji}</span>
                <span>{rich(text)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
