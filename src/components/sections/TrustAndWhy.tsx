import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';
import { Icon, type IconName } from '../Icon';
import { FeatureGrid, SectionHead, type Feature } from './FeatureCard';

const TRUST_POINTS: Array<{ icon: IconName; text: MessageKey }> = [
  { icon: 'clock', text: 'trust1' },
  { icon: 'globe', text: 'trust2' },
  { icon: 'user', text: 'trust3' },
  { icon: 'pin', text: 'trust4' },
];

/** Thin band of reassurance just under the hero. */
export function TrustStrip() {
  const { t, rich } = useI18n();
  return (
    <section className="trust" aria-label={t('trust_aria')}>
      <ul className="wrap">
        {TRUST_POINTS.map(({ icon, text }) => (
          <li key={text}>
            <Icon name={icon} />
            <span>{rich(text)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const COMPARISON: Array<[MessageKey, MessageKey]> = [
  ['c1a', 'c1b'],
  ['c2a', 'c2b'],
  ['c3a', 'c3b'],
  ['c4a', 'c4b'],
];

const WHY_FEATURES: Feature[] = [
  { emoji: '🎄', title: 'grow_h', text: 'grow_p' },
  { emoji: '💝', title: 'personal_h', text: 'personal_p' },
  { emoji: '✈️', title: 'story_h', text: 'story_p' },
];

/** Why a language makes a better present than another object. */
export function WhySection() {
  const { rich } = useI18n();
  return (
    <section className="section" id="why" aria-labelledby="why-title">
      <div className="wrap">
        <div className="why-intro">
          <SectionHead eyebrow="why_eyebrow" title="why_h2" titleId="why-title" intro="why_p" />
          <table className="compare reveal d1">
            <caption className="sr-only">{rich('compare_caption')}</caption>
            <thead>
              <tr>
                <th scope="col">{rich('th1')}</th>
                <th scope="col">{rich('th2')}</th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([gadget, lessons]) => (
                <tr key={gadget}>
                  <td>{rich(gadget)}</td>
                  <td>{rich(lessons)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <FeatureGrid features={WHY_FEATURES} />
      </div>
    </section>
  );
}

const WHO_FEATURES: Feature[] = [
  { emoji: '🥐', title: 'who1_h', text: 'who1_p' },
  { emoji: '❄️', title: 'who2_h', text: 'who2_p' },
  { emoji: '🧳', title: 'who3_h', text: 'who3_p' },
  { emoji: '📚', title: 'who4_h', text: 'who4_p' },
  { emoji: '💼', title: 'who5_h', text: 'who5_p' },
  { emoji: '🥖', title: 'who6_h', text: 'who6_p' },
];

/** Who the lessons are for. */
export function WhoSection() {
  const { rich } = useI18n();
  return (
    <section className="section who" id="who" aria-labelledby="who-title">
      <div className="wrap">
        <SectionHead eyebrow="who_eyebrow" title="who_h2" titleId="who-title" centred />
        <FeatureGrid features={WHO_FEATURES} />
        <p className="who-note reveal">{rich('who_note')}</p>
      </div>
    </section>
  );
}
