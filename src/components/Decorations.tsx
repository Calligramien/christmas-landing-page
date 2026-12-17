/**
 * Small illustrations reused in several places (both pages).
 */

/** A sprig of holly with two red berries (drawn once in the icon sprite). */
export function Holly({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 120 84" aria-hidden="true">
      <use href="#i-holly" />
    </svg>
  );
}

/** The little French flag: blue, white, red. */
export function Tricolour({ className }: { className: string }) {
  return (
    <span className={className} aria-hidden="true">
      <i /><i /><i />
    </span>
  );
}

/** "Learn French with Damien", in the brand's serif. */
export function BrandName() {
  return (
    <>
      Learn French <i>with</i> Damien
    </>
  );
}

/** The golden croissant (hero decoration and the "0" of the 404 page). */
export function Croissant({ className }: { className: string }) {
  const gradient = (id: string, cx: number, cy: number, r: number) => (
    <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={cx} cy={cy} r={r}>
      <stop offset="0" stopColor="#FAC872" />
      <stop offset=".6" stopColor="#E08A30" />
      <stop offset="1" stopColor="#B8641E" />
    </radialGradient>
  );
  const crust = { stroke: '#93501A', strokeWidth: 1.3, strokeLinejoin: 'round' } as const;
  const shine = { stroke: '#FFF3D6', strokeLinecap: 'round', fill: 'none', opacity: 0.75 } as const;
  const fold = { stroke: '#FFD38A', strokeWidth: 2.2, strokeLinecap: 'round', opacity: 0.9 } as const;

  return (
    <svg className={className} viewBox="34 20 132 104" aria-hidden="true">
      <defs>
        {gradient('croissant-tip-right', 146.7, 87.3, 29.1)}
        {gradient('croissant-tip-left', 53.3, 87.3, 29.1)}
        {gradient('croissant-side-right', 139, 60.6, 40.9)}
        {gradient('croissant-side-left', 61, 60.6, 40.9)}
        {gradient('croissant-middle', 100, 42.1, 47.5)}
      </defs>
      <ellipse cx="100" cy="110" rx="46" ry="5" fill="#000" opacity=".28" />
      <path d="M155.6 71.7 L156.8 73.1 L157.9 74.4 L158.8 75.9 L159.6 77.4 L160.2 78.9 L160.7 80.5 L160.9 82.1 L161.0 83.8 L160.9 85.4 L160.5 87.0 L160.0 88.7 L159.3 90.2 L158.5 91.8 L157.5 93.3 L156.3 94.7 L155.1 96.0 L153.8 97.3 L152.4 98.5 L151.0 99.7 L149.6 100.8 C147.3 108.8 125.0 103.1 127.3 95.0 L126.9 94.2 L126.5 93.3 L126.0 92.5 L125.6 91.7 L125.1 91.0 L124.6 90.2 L124.1 89.6 L123.7 88.9 L123.2 88.3 L122.8 87.6 L122.4 87.0 L122.1 86.5 L121.8 85.9 L121.5 85.3 L121.3 84.8 L121.1 84.2 L120.9 83.7 L120.7 83.1 L120.6 82.6 L120.4 82.0 Z" fill="url(#croissant-tip-right)" {...crust} />
      <path d="M153.6 81.4 Q154.1 87.2 153.8 92.9" strokeWidth="2.8" {...shine} />
      <path d="M50.4 100.8 L49.0 99.7 L47.6 98.5 L46.2 97.3 L44.9 96.0 L43.7 94.7 L42.5 93.3 L41.5 91.8 L40.7 90.2 L40.0 88.7 L39.5 87.0 L39.1 85.4 L39.0 83.8 L39.1 82.1 L39.3 80.5 L39.8 78.9 L40.4 77.4 L41.2 75.9 L42.1 74.4 L43.2 73.1 L44.4 71.7 L79.6 82.0 L79.4 82.6 L79.3 83.1 L79.1 83.7 L78.9 84.2 L78.7 84.8 L78.5 85.3 L78.2 85.9 L77.9 86.5 L77.6 87.0 L77.2 87.6 L76.8 88.3 L76.3 88.9 L75.9 89.6 L75.4 90.2 L74.9 91.0 L74.4 91.7 L74.0 92.5 L73.5 93.3 L73.1 94.2 L72.7 95.0 C75.0 103.1 52.7 108.8 50.4 100.8 Z" fill="url(#croissant-tip-left)" {...crust} />
      <path d="M46.2 92.9 Q45.9 87.2 46.4 81.4" strokeWidth="2.8" {...shine} />
      <path d="M133.7 39.4 L136.2 39.7 L138.6 40.1 L141.1 40.7 L143.4 41.5 L145.6 42.4 L147.7 43.5 L149.6 44.9 L151.4 46.4 L152.9 48.0 L154.2 49.9 L155.3 51.8 L156.2 53.9 L156.8 56.1 L157.2 58.3 L157.3 60.6 L157.3 62.8 L157.1 65.1 L156.7 67.4 L156.2 69.6 L155.6 71.7 L120.4 82.0 L119.6 81.6 L118.7 81.2 L117.8 80.9 L116.9 80.6 L116.1 80.3 L115.3 80.1 L114.5 79.9 L113.8 79.6 L113.1 79.4 L112.5 79.2 L112.0 78.9 L111.5 78.7 L111.1 78.4 L110.7 78.1 L110.3 77.7 L109.9 77.3 L109.6 76.9 L109.3 76.5 L109.0 76.0 L108.7 75.5 Z" fill="url(#croissant-side-right)" {...crust} />
      <path d="M110.4 74.2 L136.6 39.5" {...fold} />
      <path d="M141.5 49.3 Q147.1 54.9 151.8 61.1" strokeWidth="3.9" {...shine} />
      <path d="M44.4 71.7 L43.8 69.6 L43.3 67.4 L42.9 65.1 L42.7 62.8 L42.7 60.6 L42.8 58.3 L43.2 56.1 L43.8 53.9 L44.7 51.8 L45.8 49.9 L47.1 48.0 L48.6 46.4 L50.4 44.9 L52.3 43.5 L54.4 42.4 L56.6 41.5 L58.9 40.7 L61.4 40.1 L63.8 39.7 L66.3 39.4 L91.3 75.5 L91.0 76.0 L90.7 76.5 L90.4 76.9 L90.1 77.3 L89.7 77.7 L89.3 78.1 L88.9 78.4 L88.5 78.7 L88.0 78.9 L87.5 79.2 L86.9 79.4 L86.2 79.6 L85.5 79.9 L84.7 80.1 L83.9 80.3 L83.1 80.6 L82.2 80.9 L81.3 81.2 L80.4 81.6 L79.6 82.0 Z" fill="url(#croissant-side-left)" {...crust} />
      <path d="M89.6 74.2 L63.4 39.5" {...fold} />
      <path d="M48.2 61.1 Q52.9 54.9 58.5 49.3" strokeWidth="3.9" {...shine} />
      <path d="M66.3 39.4 L68.6 36.6 L71.2 33.9 L74.1 31.3 L77.2 29.0 L80.5 26.9 L84.1 25.2 L87.9 23.7 L91.9 22.7 L95.9 22.1 L100.0 21.8 L104.1 22.1 L108.1 22.7 L112.1 23.7 L115.9 25.2 L119.5 26.9 L122.8 29.0 L125.9 31.3 L128.8 33.9 L131.4 36.6 L133.7 39.4 L108.7 75.5 L107.5 75.7 L106.5 75.9 L105.5 76.1 L104.5 76.3 L103.7 76.5 L102.8 76.8 L102.1 76.9 L101.4 77.1 L100.7 77.2 L100.0 77.2 L99.3 77.2 L98.6 77.1 L97.9 76.9 L97.2 76.8 L96.3 76.5 L95.5 76.3 L94.5 76.1 L93.5 75.9 L92.5 75.7 L91.3 75.5 Z" fill="url(#croissant-middle)" {...crust} />
      <path d="M86.0 32.7 Q100.0 31.3 114.0 32.7" strokeWidth="4.5" {...shine} />
    </svg>
  );
}
