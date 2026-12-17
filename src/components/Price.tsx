import { useCountdown } from '../hooks/useCountdown';
import { useI18n } from '../i18n/I18nProvider';

type PriceProps = {
  /** The hero also shows the "save 10 €" pill. */
  showSaving?: boolean;
  className?: string;
};

/** Current price, with the usual price struck through while the Christmas offer runs. */
export function Price({ showSaving = false, className = '' }: PriceProps) {
  const { rich } = useI18n();
  const { isPromoActive } = useCountdown();

  return (
    <p className={`price ${className}`.trim()}>
      <span className="now">{rich(isPromoActive ? 'price_now_promo' : 'price_now_after')}</span>
      {isPromoActive && <s className="was">{rich('price_was')}</s>}
      {isPromoActive && showSaving && <span className="save">{rich('price_save')}</span>}
    </p>
  );
}
