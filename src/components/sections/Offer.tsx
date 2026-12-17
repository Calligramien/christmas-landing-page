import { useCountdown } from '../../hooks/useCountdown';
import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';
import { Checkout } from '../checkout/Checkout';
import { GiveButton } from '../GiveButton';
import { Icon } from '../Icon';
import { Price } from '../Price';

const INCLUDED: Array<{ item: MessageKey; value: MessageKey; bonus?: boolean }> = [
  { item: 'chip_lessons', value: 'val_value' },
  { item: 'i2', value: 'val_incl' },
  { item: 'i3', value: 'val_incl' },
  { item: 'i4', value: 'val_incl' },
  { item: 'i5', value: 'val_bonus', bonus: true },
];

/** Summary of the offer, followed by the embedded checkout. */
export function OfferSection() {
  const { rich } = useI18n();
  const { isPromoActive } = useCountdown();

  return (
    <section className="section offer" id="offer" aria-labelledby="offer-title" tabIndex={-1}>
      <div className="wrap">
        <div className="offer-box reveal">
          <div className="offer-top">
            <h2 id="offer-title">{rich('offer_h2')}</h2>
            {isPromoActive && (
              <p className="ends">
                <span aria-hidden="true">🎄 </span>
                <span>{rich('offer_ends')}</span>
              </p>
            )}
          </div>
          <ul className="offer-list">
            {INCLUDED.map(({ item, value, bonus }) => (
              <li key={item}>
                <span className="item">
                  <Icon name="check" />
                  <span>{rich(item)}</span>
                </span>
                <span className={`val${bonus ? ' bonus' : ''}`}>{rich(value)}</span>
              </li>
            ))}
          </ul>
          <div className="offer-bottom">
            <Price />
            {isPromoActive && <p className="per-lesson">{rich('per_lesson')}</p>}
            <GiveButton placement="offer" />
            <p className="micro">{rich('micro_offer')}</p>
          </div>
        </div>
        <Checkout />
      </div>
    </section>
  );
}
