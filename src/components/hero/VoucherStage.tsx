import { useRef } from "react";
import { useCountdown } from "../../hooks/useCountdown";
import { useThrowableCard } from "../../hooks/useThrowableCard";
import { useI18n } from "../../i18n/I18nProvider";
import { BrandName, Croissant, Holly, Tricolour } from "../Decorations";
import { Icon } from "../Icon";

/** The red ribbon bow tied on the card. */
function Bow() {
  return (
    <svg className="bow" viewBox="0 0 100 90" aria-hidden="true">
      <defs>
        <linearGradient id="bow-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#B53246" />
          <stop offset="1" stopColor="#6F1624" />
        </linearGradient>
      </defs>
      <path d="M46 44 34 86l10-6 6 8V46z" fill="#7E1A29" />
      <path d="M54 44 66 86l-10-6-6 8V46z" fill="#8E1F2F" />
      <path
        d="M50 40C30 5 4 12 10 34c4 14 26 14 40 6z"
        fill="url(#bow-ribbon)"
      />
      <path
        d="M50 40C70 5 96 12 90 34c-4 14-26 14-40 6z"
        fill="url(#bow-ribbon)"
      />
      <path
        d="M18 22c6-6 18-2 28 14M82 22c-6-6-18-2-28 14"
        stroke="#D9566A"
        strokeWidth="1.5"
        fill="none"
        opacity=".6"
      />
      <circle cx="40" cy="47" r="4.2" fill="#C42F44" />
      <circle cx="60" cy="47" r="4.2" fill="#C42F44" />
      <circle cx="50" cy="41" r="8.5" fill="#C9A45C" />
      <circle cx="47.5" cy="38.5" r="3" fill="#F1E3C0" />
    </svg>
  );
}

/** Vintage Paris stamp with the Arc de Triomphe. */
function ParisStamp() {
  return (
    <div className="deco deco-stamp" aria-hidden="true">
      <div className="stamp-in">
        <Tricolour className="stamp-flag" />
        <svg
          viewBox="0 0 60 52"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 7h52v6H4z" />
          <path d="M3 13h54" />
          <path d="M7 13v35M53 13v35" />
          <path d="M7 19h46" />
          <path d="M21 48V35a9 9 0 0 1 18 0v13" />
          <path d="M11 25h7v8h-7zM42 25h7v8h-7z" />
          <path d="M2 48h56" />
        </svg>
        <b>PARIS</b>
      </div>
    </div>
  );
}

const SPARKS = ["s1", "s2", "s3", "s4", "s5"] as const;

/** The gift card you can pick up and throw, with its Paris decorations around it. */
export function VoucherStage() {
  const { t, rich } = useI18n();
  const { isPromoActive } = useCountdown();
  const stage = useRef<HTMLDivElement>(null);
  const mover = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  useThrowableCard(stage, mover, card);

  return (
    <div className="stage-col reveal d2">
      <div
        className="voucher-stage"
        ref={stage}
        role="img"
        aria-label={t("stage_aria")}
      >
        <svg
          className="deco deco-eiffel ico"
          viewBox="0 0 60 120"
          aria-hidden="true"
        >
          <use href="#i-eiffel" />
        </svg>
        <ParisStamp />
        <Croissant className="deco deco-croissant" />
        {SPARKS.map((spark) => (
          <svg
            key={spark}
            className={`spark ${spark}`}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <use href="#i-star" />
          </svg>
        ))}

        <div className="voucher-mover" ref={mover} aria-hidden="true">
          <div className="voucher" ref={card}>
            <div className="v-snow" />
            <div className="v-frame" />
            <div className="ribbon-v" />
            <div className="ribbon-h" />
            <Holly className="holly" />
            <Bow />
            <div className="voucher-content">
              <div>
                <div className="v-kicker">{rich("v_kicker")}</div>
                <div className="v-title">{rich("v_title")}</div>
                <div className="v-script" lang="fr">
                  Joyeux Noël
                </div>
              </div>
              <div className="v-meta">
                {rich("chip_lessons")}
                <br />
                {rich("chip_valid")}
              </div>
              <div className="v-brand">
                <Tricolour className="tri" />
                <span>
                  <BrandName />
                </span>
              </div>
            </div>
            <div className="v-serial">N° 25 12</div>
            <div className="v-glare" />
          </div>
          {isPromoActive && <div className="v-tag">{rich("v_tag")}</div>}
        </div>
      </div>
      <p className="stage-hint" aria-hidden="true">
        <Icon name="hand" />
        <span>{rich("hint_fine")}</span>
      </p>
    </div>
  );
}
