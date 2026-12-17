import type { MouseEvent } from 'react';
import { useI18n } from '../i18n/I18nProvider';
import type { MessageKey } from '../i18n/types';
import { useCheckout } from './checkout/CheckoutContext';
import { Icon } from './Icon';
import { Sleigh } from './Sleigh';

type GiveButtonProps = {
  /** Where the button is, for the statistics (hero, offer, final, sticky bar). */
  placement: 'hero' | 'offer' | 'final' | 'sticky';
  label?: MessageKey;
  className?: string;
  id?: string;
  /** The sleigh flies out on hover (large screens with a mouse only). */
  withSleigh?: boolean;
  tabIndex?: number;
};

/**
 * The main call to action. It is a real link to #checkout (works without JavaScript),
 * and with JavaScript it loads the checkout and scrolls to it smoothly.
 */
export function GiveButton({ placement, label = 'cta_give', className = '', id, withSleigh = true, tabIndex }: GiveButtonProps) {
  const { rich } = useI18n();
  const { goToCheckout } = useCheckout();

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    goToCheckout();
  };

  return (
    <a
      className={`btn btn-give ${className}`.trim()}
      id={id}
      href="#checkout"
      onClick={onClick}
      tabIndex={tabIndex}
      data-umami-event="give-voucher"
      data-umami-event-placement={placement}
    >
      {withSleigh && <Sleigh />}
      <span>{rich(label)}</span>
      <Icon name="arrow" className="ico arrow" />
    </a>
  );
}
