// Last modified: 2026-05-03 19:23 IST

/**
 * Single source for public subdirectory + canonical URLs used in metadata and links.
 * Keep in sync with `NEXT_PUBLIC_APP_BASE_PATH` (.env.example) and `next.config.ts`.
 */
export const APP_BASE_PATH =
  process.env.NEXT_PUBLIC_APP_BASE_PATH ??
  "/tools/demat-charges-comparison";

export const SITE_ORIGIN =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://letsthinkwise.com";

export const SITE_CANONICAL = `${SITE_ORIGIN}${APP_BASE_PATH}/`;

export const SITE_DESCRIPTION =
  "Compare annual demat and trading costs across major Indian brokers. Model turnover, AMC, statutory charges, API fees, MTF, and referral-friendly ranked results—on one SEO-friendly page.";

export const OG_IMAGE_URL = `${SITE_ORIGIN}${APP_BASE_PATH}/og-placeholder.svg`;
