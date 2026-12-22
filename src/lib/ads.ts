export const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || '';
export const adsOn = process.env.NEXT_PUBLIC_ADSENSE_ENABLED === 'true' && /^ca-pub-\d{16}$/.test(client);
export const googleCmp = process.env.NEXT_PUBLIC_GOOGLE_CMP === 'true';
export const slots = {
  homeTop: process.env.NEXT_PUBLIC_AD_SLOT_HOME_TOP,
  homeContent: process.env.NEXT_PUBLIC_AD_SLOT_HOME_CONTENT,
  articleTop: process.env.NEXT_PUBLIC_AD_SLOT_ARTICLE_TOP,
  articleMiddle: process.env.NEXT_PUBLIC_AD_SLOT_ARTICLE_MIDDLE,
  articleBottom: process.env.NEXT_PUBLIC_AD_SLOT_ARTICLE_BOTTOM,
  sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR,
  banner: process.env.NEXT_PUBLIC_AD_SLOT_BANNER,
};
export type Placement = keyof typeof slots;
export type Consent = { analytics: boolean; ads: boolean };
export const KEY = 'consent-v2';
export function readConsent(): Consent | null {
  try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { return null; }
}
