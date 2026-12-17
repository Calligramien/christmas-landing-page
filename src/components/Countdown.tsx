import { useCountdown } from '../hooks/useCountdown';
import { useI18n } from '../i18n/I18nProvider';
import type { MessageKey } from '../i18n/types';

const UNITS = [
  { value: 'days', label: 'cd_days' },
  { value: 'hours', label: 'cd_hours' },
  { value: 'minutes', label: 'cd_min' },
  { value: 'seconds', label: 'cd_sec' },
] as const;

type CountdownProps = {
  /** Small title above the boxes (only in the hero). */
  titleKey?: MessageKey;
  /** Sentence under the boxes, read by screen readers instead of the ticking digits. */
  noteKey: MessageKey;
};

/**
 * Days, hours, minutes and seconds until midnight at the end of 25 December (Paris time).
 * Hidden once the offer has ended: the parent shows the "offer ended" sentence instead.
 */
export function Countdown({ titleKey, noteKey }: CountdownProps) {
  const { rich } = useI18n();
  const { timeLeft, isPromoActive } = useCountdown();
  if (!isPromoActive) return null;

  return (
    <div className="countdown-block">
      {titleKey && <p className="countdown-label" aria-hidden="true">{rich(titleKey)}</p>}
      {/* The ticking digits are hidden from screen readers (they would be read out every second);
          the sentence underneath gives them the deadline once, clearly. */}
      <div className="countdown" aria-hidden="true">
        {UNITS.map(({ value, label }) => (
          <div className="cd-unit" key={value}>
            <span className="cd-num">{timeLeft ? timeLeft[value] : '00'}</span>
            <span className="cd-txt">{rich(label)}</span>
          </div>
        ))}
      </div>
      <p className="countdown-note">{rich(noteKey)}</p>
    </div>
  );
}
