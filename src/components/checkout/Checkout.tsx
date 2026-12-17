import { useEffect, useRef, useState } from 'react';
import { LINKS } from '../../config';
import { useHasInteracted } from '../../hooks/useHasInteracted';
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
 * It costs nothing until it is needed: the frame and Acuity's script only load when a visitor
 * who is scrolling through the page gets close to it, or as soon as they press a
 * "Give this voucher" button. Acuity's checkout is heavy, so it never loads with the page itself.
 * If Acuity is slow or blocked (ad blocker, strict browser), a clean button to open
 * the checkout in a new tab takes its place.
 */
export function Checkout() {
  const { t, rich } = useI18n();
  const { isRequested, requestCheckout, focusRequests } = useCheckout();
  const box = useRef<HTMLDivElement>(null);
  const isNear = useInView(box, { rootMargin: '700px 0px', once: true });
  const hasInteracted = useHasInteracted();
  const [status, setStatus] = useState<Status>('idle');
  const shouldLoad = isRequested || (isNear && hasInteracted);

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
  // Sections the visitor has not seen yet are only laid out on arrival (see content-visibility
  // in base.css), so their real height can differ a little from the estimate: once the scroll
  // has finished, a second, short scroll corrects the landing point if needed.
  useEffect(() => {
    const target = box.current;
    if (focusRequests === 0 || !target) return;
    const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';
    target.scrollIntoView({ behavior, block: 'start' });
    target.focus({ preventScroll: true });

    let corrections = 0;
    const correct = () => {
      if (corrections++ >= 2 || Math.abs(target.getBoundingClientRect().top - scrollMargin(target)) < 24) return;
      target.scrollIntoView({ behavior, block: 'start' });
    };
    const onScrollEnd = () => correct();
    window.addEventListener('scrollend', onScrollEnd);
    const fallback = window.setTimeout(correct, 1200); // browsers without the "scrollend" event
    const stop = window.setTimeout(() => window.removeEventListener('scrollend', onScrollEnd), 4000);
    return () => {
      window.removeEventListener('scrollend', onScrollEnd);
      window.clearTimeout(fallback);
      window.clearTimeout(stop);
    };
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

/** Space kept above the checkout when scrolling to it (scroll-margin-top in the CSS). */
function scrollMargin(element: HTMLElement): number {
  return parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
}
