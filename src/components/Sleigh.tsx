/**
 * Father Christmas's sleigh, flying out of the "Give this voucher" buttons on hover.
 * Desktop only (mouse and wide screen, see effects.css): it is never drawn on phones or tablets.
 * Pure CSS animation of transform and opacity, so it never slows the page down.
 */
export function Sleigh() {
  return (
    <span className="sleigh" aria-hidden="true">
      <span className="sleigh-trail">
        <i /><i /><i /><i />
      </span>
      <svg className="sleigh-art" viewBox="0 0 168 72">
        {/* reins */}
        <path d="M56 36C78 30 98 30 118 33" fill="none" stroke="#E6D3A8" strokeWidth="1.6" strokeLinecap="round" />
        {/* reindeer */}
        <g fill="#9A6234">
          <path d="M110 34c2-8 14-10 26-8 6 1 10 4 11 8 0 5-6 8-15 8-10 0-20-1-22-8z" />
          <path d="M140 29c3-7 6-13 11-16l5 2c-3 5-6 11-9 17z" />
          <path d="M150 12c4-3 10-2 13 1 1 2-1 4-4 4l-6 1c-3-1-4-4-3-6z" />
          <path d="M118 40l-7 12 3 1 8-11z" />
          <path d="M125 41l-4 14h3l5-13z" />
          <path d="M136 40l10 10 2-2-9-9z" />
          <path d="M141 38l11 6 1-3-10-5z" />
          <path d="M111 31c-5-3-8-1-9 2 3 0 6 0 9 1z" />
        </g>
        <path d="M152 12c-2-6 0-10 4-12m-5 8c-3-2-4-5-3-7m6 5c3-1 5-3 5-5" fill="none" stroke="#7A4A24" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="163.5" cy="14" r="2.4" fill="#E0334A" />
        <circle cx="155" cy="13" r="1" fill="#2A1A10" />
        <path d="M120 33h16" stroke="#C9A45C" strokeWidth="2.2" strokeLinecap="round" />
        {/* sleigh */}
        <path d="M8 58c12 4 40 4 58 0 6-2 10-6 8-11" fill="none" stroke="#C9A45C" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M20 54l2 4m28-4v5" stroke="#C9A45C" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 34c0-4 4-5 8-4l4 14h32c4 0 6-4 8-8s6-4 6 0c0 10-6 18-16 18H20c-7 0-10-6-10-20z" fill="#A82536" />
        <path d="M14 46c10 2 30 2 48-2" fill="none" stroke="#E6C36E" strokeWidth="1.6" />
        {/* Father Christmas */}
        <path d="M26 44c0-10 4-17 12-17s12 7 12 17z" fill="#D2334A" />
        <path d="M27 40h22" stroke="#FBF6EE" strokeWidth="3" />
        <circle cx="38" cy="23" r="6" fill="#F2C9A4" />
        <path d="M32 24c1 7 11 7 12 0-2 3-10 3-12 0z" fill="#FBF6EE" />
        <path d="M31.5 20c.5-7 6.5-10 12.5-7 3 2 5 5 6 7z" fill="#D2334A" />
        <path d="M31 20.5h14" stroke="#FBF6EE" strokeWidth="3" strokeLinecap="round" />
        <circle cx="50.5" cy="20" r="2.3" fill="#FBF6EE" />
        {/* sack of presents */}
        <path d="M12 34c-2-10 4-15 10-14 5 1 6 8 4 16z" fill="#8A6A2A" />
        <path d="M18 20l2-5m-2 5l-3-4" stroke="#C9A45C" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    </span>
  );
}
