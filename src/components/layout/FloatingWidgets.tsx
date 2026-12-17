import { useEffect, useRef, useState } from 'react';
import { ASSETS } from '../../config';
import { useCountdown } from '../../hooks/useCountdown';
import { useI18n } from '../../i18n/I18nProvider';
import { trackEvent } from '../../lib/analytics';
import { MusicPlayer } from '../../lib/musicPlayer';
import { GiveButton } from '../GiveButton';
import { Icon } from '../Icon';

/**
 * Round button in the bottom-left corner that plays or pauses the Christmas music.
 * Track: "We Wish You A Merry Christmas" by NastelBom (Pixabay Content License).
 */
export function MusicToggle() {
  const { t, rich } = useI18n();
  const [playing, setPlaying] = useState(false);
  const [supported, setSupported] = useState(true);
  const player = useRef<MusicPlayer | null>(null);

  useEffect(() => setSupported(MusicPlayer.isSupported()), []);

  // The music stops when the visitor switches tab or minimises the window.
  useEffect(() => {
    const onVisibilityChange = () => {
      if (document.hidden && playing) {
        player.current?.pause();
        setPlaying(false);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => document.removeEventListener('visibilitychange', onVisibilityChange);
  }, [playing]);

  if (!supported) return null;

  const toggle = () => {
    player.current ??= new MusicPlayer(ASSETS.music);
    if (playing) {
      player.current.pause();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    trackEvent('music-play');
    player.current.play().catch(() => setPlaying(false));
  };

  return (
    <button
      className="music-toggle"
      type="button"
      aria-pressed={playing}
      aria-label={t(playing ? 'm_aria_pause' : 'm_aria_play')}
      onClick={toggle}
    >
      <Icon name="music" className="ico m-note" />
      <span className="m-bars" aria-hidden="true"><i /><i /><i /></span>
      <span className="m-label" aria-hidden="true">{rich(playing ? 'm_label_on' : 'm_label')}</span>
    </button>
  );
}

/**
 * Price and button pinned to the bottom of the screen on phones and tablets,
 * shown once the hero button has scrolled away, hidden again near the checkout
 * and the final call to action (no point repeating them there).
 */
export function StickyBar() {
  const { rich } = useI18n();
  const { isPromoActive } = useCountdown();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById('hero-cta');
    const final = document.querySelector('.final');
    const checkout = document.getElementById('checkout');
    if (!hero || !final || !checkout || !('IntersectionObserver' in window)) return;

    let heroOnScreenOrBelow = true, finalOnScreen = false, checkoutOnScreen = false;
    const update = () => setVisible(!heroOnScreenOrBelow && !finalOnScreen && !checkoutOnScreen);

    const observers = [
      new IntersectionObserver(([entry]) => {
        // Visible, or not reached yet (still below the screen): no bar.
        heroOnScreenOrBelow = entry.isIntersecting || entry.boundingClientRect.top > 0;
        update();
      }),
      new IntersectionObserver(([entry]) => { finalOnScreen = entry.isIntersecting; update(); }),
      new IntersectionObserver(([entry]) => { checkoutOnScreen = entry.isIntersecting; update(); }),
    ];
    observers[0].observe(hero);
    observers[1].observe(final);
    observers[2].observe(checkout);
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  // Lets the music button move up so the two never overlap.
  useEffect(() => {
    document.body.classList.toggle('sticky-on', visible);
  }, [visible]);

  return (
    <div className={`sticky-cta${visible ? ' show' : ''}`} aria-hidden={!visible}>
      <p className="s-price">{rich(isPromoActive ? 's_promo' : 's_after')}</p>
      <GiveButton placement="sticky" label="s_btn" withSleigh={false} tabIndex={visible ? 0 : -1} />
    </div>
  );
}
