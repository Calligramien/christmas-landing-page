import { useCountdown } from '../../hooks/useCountdown';
import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';
import { Countdown } from '../Countdown';
import { GiveButton } from '../GiveButton';
import { Icon } from '../Icon';
import { Price } from '../Price';
import { SnowCanvas } from '../SnowCanvas';
import { VoucherStage } from './VoucherStage';

const CHIPS: MessageKey[] = ['chip_lessons', 'chip_month2', 'chip_valid', 'chip_levels'];

export function Hero() {
  const { t, rich } = useI18n();
  const { isPromoActive } = useCountdown();

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <SnowCanvas density={0.5} maxFlakes={100} />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow reveal">{rich('hero_eyebrow')}</p>
          <h1 id="hero-title" className="reveal d1">{rich('hero_h1')}</h1>
          <p className="lead reveal d2">{rich('hero_lead')}</p>

          <div className="reveal d2">
            <Price showSaving />
          </div>

          <ul className="chips reveal d3" aria-label={t('chips_aria')}>
            {CHIPS.map((key) => (
              <li key={key}>
                <Icon name="star" />
                <span>{rich(key)}</span>
              </li>
            ))}
          </ul>

          <div className="reveal d3">
            {isPromoActive ? (
              <Countdown titleKey="cd_label" noteKey="cd_note_hero" />
            ) : (
              <p className="countdown-note">{rich('cd_expired')}</p>
            )}
          </div>

          <div className="hero-ctas reveal d3">
            <GiveButton placement="hero" id="hero-cta" />
            <a className="btn btn-ghost" href="#how" data-umami-event="how-it-works">{rich('cta_how')}</a>
          </div>
          <p className="micro reveal d3">{rich('micro_hero')}</p>
        </div>
        <VoucherStage />
      </div>
    </section>
  );
}
