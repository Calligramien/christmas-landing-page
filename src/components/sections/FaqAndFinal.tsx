import { useI18n } from '../../i18n/I18nProvider';
import type { MessageKey } from '../../i18n/types';
import { Countdown } from '../Countdown';
import { Holly } from '../Decorations';
import { GiveButton } from '../GiveButton';
import { SnowCanvas } from '../SnowCanvas';
import { SectionHead } from './FeatureCard';

const QUESTIONS: Array<[MessageKey, MessageKey]> = [
  ['q1', 'a1'], ['q2', 'a2'], ['q3', 'a3'], ['q4', 'a4'], ['q5', 'a5'],
  ['q6', 'a6'], ['q7', 'a7'], ['q8', 'a8'], ['q9', 'a9'], ['q10', 'a10'],
];

/** Questions and answers, using the native <details> element (accessible, no script needed). */
export function FaqSection() {
  const { rich } = useI18n();
  return (
    <section className="section" id="faq" aria-labelledby="faq-title">
      <div className="wrap">
        <SectionHead eyebrow="faq_eyebrow" title="faq_h2" titleId="faq-title" centred />
        <div className="faq-list reveal">
          {QUESTIONS.map(([question, answer]) => (
            <details key={question}>
              <summary>{rich(question)}</summary>
              <p>{rich(answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Last call to action, on a starry night background. */
export function FinalSection() {
  const { rich } = useI18n();
  return (
    <section className="section final" aria-labelledby="final-title">
      <SnowCanvas density={0.45} maxFlakes={70} />
      <Holly className="final-holly fh-left" />
      <Holly className="final-holly fh-right" />
      <div className="wrap">
        <p className="eyebrow reveal" lang="fr">Joyeux Noël</p>
        <h2 id="final-title" className="reveal d1">{rich('final_h2')}</h2>
        <p className="lead reveal d2">{rich('final_lead')}</p>
        <div className="reveal d2">
          <Countdown noteKey="final_note" />
        </div>
        <div className="reveal d3">
          <GiveButton placement="final" />
        </div>
        <p className="micro reveal d3">{rich('final_micro')}</p>
      </div>
    </section>
  );
}
