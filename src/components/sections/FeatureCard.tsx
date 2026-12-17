import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';

export type Feature = { emoji: string; title: MessageKey; text: MessageKey };

const DELAYS = ['', ' d1', ' d2'];

/** A grid of small cards with an emoji, a title and a sentence (used by "Why" and "Who"). */
export function FeatureGrid({ features }: { features: Feature[] }) {
  const { rich } = useI18n();
  return (
    <div className="grid-3">
      {features.map((feature, index) => (
        <article className={`card reveal${DELAYS[index % 3]}`} key={feature.title}>
          <div className="icon" aria-hidden="true">{feature.emoji}</div>
          <h3>{rich(feature.title)}</h3>
          <p>{rich(feature.text)}</p>
        </article>
      ))}
    </div>
  );
}

/** Eyebrow, heading and optional intro: the same opening for every section. */
export function SectionHead({
  eyebrow,
  title,
  titleId,
  intro,
  centred = false,
}: {
  eyebrow: MessageKey;
  title: MessageKey;
  titleId: string;
  intro?: MessageKey;
  centred?: boolean;
}) {
  const { rich } = useI18n();
  return (
    <div className={`section-head${centred ? ' center' : ''} reveal`}>
      <p className="eyebrow">{rich(eyebrow)}</p>
      <h2 id={titleId}>{rich(title)}</h2>
      {intro && <p>{rich(intro)}</p>}
    </div>
  );
}
