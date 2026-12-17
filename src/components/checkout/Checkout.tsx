import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../../config';
import { useInView } from '../../hooks/useInView';
import { prefersReducedMotion } from '../../hooks/useMediaQuery';
import { useI18n } from '../../i18n/I18nProvider';
import { Icon } from '../Icon';
import { useCheckout } from './CheckoutContext';

/** After this delay without Acuity appearing, a clear "open the checkout" button is shown. */
const SLOW_AFTER_MS = 6000;

type Status = 'idle' | 'loading' | 'slow' | 'blocked';

/**
 * The Acuity checkout, embedded in the page.
 *
 * It costs nothing until it is needed: the frame and Acuity's script only load when the
 * visitor gets close to it, or as soon as they press a "Give this voucher" button.
 * If Acuity is slow or blocked (ad blocker, strict browser), a clean button to open
 * the checkout in a new tab takes its place.
 */
export function Checkout() {
  const { t, rich } = useI18n();
  const { isRequested, requestCheckout, focusRequests } = useCheckout();
  const box = useRef<HTMLDivElement>(null);
  const isNear = useInView(box, { rootMargin: '900px 0px', once: true });
  const [status, setStatus] = useState<Status>('idle');
  const shouldLoad = isRequested || isNear;

  // Load once, the first time it is needed.
  useEffect(() => {
    if (!shouldLoad || status !== 'idle') return;
    requestCheckout();
    setStatus('loading');
    const script = document.createElement('script');
    script.src = LINKS.acuityResizeScript;
    script.async = true;
    document.body.appendChild(script);
    const timer = window.setTimeout(() => setStatus((current) => (current === 'loading' ? 'slow' : current)), SLOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [shouldLoad, status, requestCheckout]);

  // If the browser's security rules refuse Acuity, show only the button straight away.
  useEffect(() => {
    const onViolation = (event: SecurityPolicyViolationEvent) => {
      if (event.blockedURI.includes('acuityscheduling')) setStatus('blocked');
    };
    document.addEventListener('securitypolicyviolation', onViolation);
    return () => document.removeEventListener('securitypolicyviolation', onViolation);
  }, []);

  // Each click on a "Give this voucher" button brings the checkout into view.
  useEffect(() => {
    if (focusRequests === 0 || !box.current) return;
    box.current.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    box.current.focus({ preventScroll: true });
  }, [focusRequests]);

  const statusClass = status === 'slow' ? ' is-slow' : status === 'blocked' ? ' is-blocked' : '';

  return (
    <div className={`checkout reveal${statusClass}`} id="checkout" ref={box} tabIndex={-1} aria-labelledby="checkout-title">
      <div className="checkout-head">
        <h3 id="checkout-title">{rich('checkout_h')}</h3>
        <p>{rich('checkout_p')}</p>
      </div>
      <div className="checkout-frame">
        <p className="checkout-loading" aria-hidden="true">
          <span className="spinner" />
          <span>{rich('checkout_loading')}</span>
        </p>
        <div className="checkout-fallback" role="status">
          <p>{rich('fallback_p')}</p>
          <a className="btn" href={LINKS.checkout} target="_blank" rel="noopener" data-umami-event="checkout-new-tab">
            <span>{rich('fallback_btn')}</span>
            <Icon name="arrow" className="ico arrow" />
          </a>
        </div>
        <iframe
          src={status === 'idle' ? undefined : LINKS.checkoutEmbedded}
          title={t('iframe_title')}
          width="100%"
          height="800"
          allow="payment"
        />
      </div>
      <p className="checkout-alt">{rich('checkout_alt')}</p>
    </div>
  );
}
