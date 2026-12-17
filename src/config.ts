/**
 * Site settings.
 * Everything you might need to change one day (dates, links, email) lives here,
 * so you never have to hunt for it in the components.
 */

/**
 * End of the Christmas offer.
 * The countdown reaches zero at midnight between 25 and 26 December, Paris time.
 * In December Paris is on UTC+1, hence "+01:00". This is correct for every visitor,
 * whatever their own time zone.
 */
export const OFFER_ENDS_AT = Date.parse('2026-12-26T00:00:00+01:00');

export const EMAIL = 'contact@learnfrenchwithdamien.com';

const MAIN_SITE = 'https://www.learnfrenchwithdamien.com';
const ACUITY_CHECKOUT =
  'https://app.acuityscheduling.com/catalog.php?owner=39483005&action=addCart&clear=1&id=2351118';

export const LINKS = {
  mainSite: MAIN_SITE,
  terms: `${MAIN_SITE}/terms-conditions`,
  privacy: `${MAIN_SITE}/privacy-policy`,
  legalNotice: `${MAIN_SITE}/legal-notice`,
  threads: 'https://www.threads.com/@calligramien',
  /** Opens the gift voucher straight in the Acuity basket (used for "open in a new tab"). */
  checkout: ACUITY_CHECKOUT,
  /** Same page, shown inside the embedded frame. */
  checkoutEmbedded: `${ACUITY_CHECKOUT}&ref=embedded_csp`,
  /** Small Acuity script that resizes the frame to fit its content. */
  acuityResizeScript: 'https://embed.acuityscheduling.com/js/embed.js',
} as const;

/**
 * Address of the sales page. "/" on a custom domain, "/christmas-landing-page/" on the
 * github.io address: Vite works it out at build time (see "base" in vite.config.ts).
 */
export const HOME_PATH = import.meta.env.BASE_URL;

/** Files served from the "public" folder. */
export const ASSETS = {
  music: `${HOME_PATH}assets/christmas-music.mp3`,
  photoDamien: `${HOME_PATH}assets/damien.webp`,
  photoSaiyuki: `${HOME_PATH}assets/saiyuki.webp`,
} as const;

/** Key used to remember the language a visitor picked (shared with the 404 page and boot.js). */
export const LANGUAGE_STORAGE_KEY = 'lfwd-lang';
