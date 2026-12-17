import { useI18n } from "../../i18n/I18nProvider";
import type { MessageKey } from "../../i18n/types";
import { SectionHead } from "./FeatureCard";

const DELAYS = ["", " d1", " d2", " d3"];

const STEPS: Array<[MessageKey, MessageKey]> = [
  ["s1_h", "s1_p"],
  ["s2_h", "s2_p"],
  ["s3_h", "s3_p"],
  ["s4_h", "s4_p"],
];

/** The four steps, from buying the voucher to the first lesson. */
export function HowSection() {
  const { rich } = useI18n();
  return (
    <section className="section how" id="how" aria-labelledby="how-title">
      <div className="wrap">
        <SectionHead
          eyebrow="cta_how"
          title="how_h2"
          titleId="how-title"
          intro="how_p"
          centred
        />
        <ol className="steps">
          {STEPS.map(([title, text], index) => (
            <li className={`step reveal${DELAYS[index]}`} key={title}>
              <span className="step-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{rich(title)}</h3>
              <p>{rich(text)}</p>
            </li>
          ))}
        </ol>
        <div className="tip reveal">
          <span aria-hidden="true">🔔</span>
          <p>{rich("tip")}</p>
        </div>
      </div>
    </section>
  );
}

const PERKS: Array<{
  emoji: string;
  title: MessageKey;
  text: MessageKey;
  highlight?: boolean;
}> = [
  { emoji: "🕊️", title: "p1_h", text: "p1_p" },
  { emoji: "🇫🇷", title: "p2_h", text: "p2_p" },
  { emoji: "🎯", title: "p3_h", text: "p3_p" },
  { emoji: "📅", title: "p4_h", text: "p4_p" },
  { emoji: "💻", title: "p5_h", text: "p5_p" },
  { emoji: "🎁", title: "chip_month2", text: "p6_p", highlight: true },
];

/** What makes these lessons different. */
export function PerksSection() {
  const { rich } = useI18n();
  return (
    <section className="section" id="perks" aria-labelledby="perks-title">
      <div className="wrap">
        <SectionHead
          eyebrow="perks_eyebrow"
          title="perks_h2"
          titleId="perks-title"
          centred
        />
        <ul className="perks">
          {PERKS.map(({ emoji, title, text, highlight }, index) => (
            <li
              className={`perk${highlight ? " highlight" : ""} reveal${DELAYS[index % 3]}`}
              key={title}
            >
              <div className="icon" aria-hidden="true">
                {emoji}
              </div>
              <div>
                <h3>{rich(title)}</h3>
                <p>{rich(text)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
