const siteUrl = String(import.meta.env.VITE_SITE_URL ?? '').replace(/\/$/, '')

/** Preview builds stay noindex. Launch requires the flag and an https origin. */
export const IS_LAUNCH =
  import.meta.env.VITE_PUBLIC_LAUNCH === 'true' && /^https:\/\/[^/]+$/i.test(siteUrl)

/** Draft legal banner stays on until a review explicitly turns it off. */
export const SHOW_LEGAL_DRAFT = import.meta.env.VITE_LEGAL_DRAFT !== 'false'
