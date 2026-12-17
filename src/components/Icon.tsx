/**
 * All the line icons of the page, drawn once and reused with <Icon name="..." />.
 * Light, crisp at any size, and no emoji rendering differences between devices.
 */
export type IconName = 'star' | 'pin' | 'check' | 'clock' | 'globe' | 'user' | 'hand' | 'holly' | 'music' | 'arrow' | 'eiffel';

export function IconSprite() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
      <symbol id="i-star" viewBox="0 0 24 24"><path d="M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"/></symbol>
      <symbol id="i-pin" viewBox="0 0 24 24"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></symbol>
      <symbol id="i-check" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.2l2.7 2.7L16 9.6"/></symbol>
      <symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
      <symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/></symbol>
      <symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4.5 21a7.5 7.5 0 0 1 15 0"/></symbol>
      <symbol id="i-hand" viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10M12 10V4.5a1.5 1.5 0 0 1 3 0V10M15 10V6.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-4.7-2.3L3.5 15.5a1.5 1.5 0 0 1 2.3-1.9L9 16.5V11"/></symbol>
      <symbol id="i-holly" viewBox="0 0 120 84"><g stroke="#1F4A35" strokeWidth="1.2" strokeLinejoin="round"> <path d="M0 0 Q3.3 -2.1 6.5 -6.5 Q12.0 -5.1 17.4 -11.9 Q22.8 -6.8 28.3 -12.8 Q33.7 -6.1 39.1 -9.2 Q44.6 -2.9 50 0 Q44.6 3.0 39.1 9.2 Q33.7 6.1 28.3 12.8 Q22.8 6.8 17.4 11.9 Q12.0 5.1 6.5 6.5 Q3.3 2.0 0 0 Z" fill="#2F6B4A" transform="translate(58 50) rotate(-152)"/> <path d="M0 0 Q3.3 -2.1 6.5 -6.5 Q12.0 -5.1 17.4 -11.9 Q22.8 -6.8 28.3 -12.8 Q33.7 -6.1 39.1 -9.2 Q44.6 -2.9 50 0 Q44.6 3.0 39.1 9.2 Q33.7 6.1 28.3 12.8 Q22.8 6.8 17.4 11.9 Q12.0 5.1 6.5 6.5 Q3.3 2.0 0 0 Z" fill="#3E8459" transform="translate(62 50) rotate(-28)"/> </g> <g stroke="#A8D1B0" strokeWidth="1.3" strokeLinecap="round" opacity=".55" fill="none"> <path d="M0 0H44" transform="translate(58 50) rotate(-152)"/><path d="M0 0H44" transform="translate(62 50) rotate(-28)"/> </g> <circle cx="52" cy="55" r="9" fill="#B3263A" stroke="#FBF6EE" strokeWidth="2"/> <circle cx="68" cy="57" r="9" fill="#C42F44" stroke="#FBF6EE" strokeWidth="2"/> <ellipse cx="49" cy="51.5" rx="2.6" ry="1.8" fill="#fff" opacity=".85" transform="rotate(-30 49 51.5)"/> <ellipse cx="65" cy="53.5" rx="2.6" ry="1.8" fill="#fff" opacity=".85" transform="rotate(-30 65 53.5)"/></symbol>
      <symbol id="i-music" viewBox="0 0 24 24"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/></symbol>
      <symbol id="i-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></symbol>
      <symbol id="i-eiffel" viewBox="0 0 60 120"><path d="M30 4v10"/><path d="M27 14h6l3 26H24z"/><path d="M22 40h16"/><path d="M24 40 15 80M36 40l9 40"/><path d="M19 60h22M25 47l10 13M35 47 25 60"/><path d="M12 80h36"/><path d="M15 86h30"/><path d="M14 86 6 116M46 86l8 30"/><path d="M20 116c0-12 4-19 10-19s10 7 10 19"/><path d="M2 116h56"/></symbol>
      </defs>
    </svg>
  );
}

type IconProps = { name: IconName; className?: string };

export function Icon({ name, className = 'ico' }: IconProps) {
  return (
    <svg className={className} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}
