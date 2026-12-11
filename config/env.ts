/**
 * Public site IDs. These are not secrets: they ship in every page's HTML. An env var overrides
 * the default (e.g. a staging property); the defaults are the live Essentia IDs.
 */
const DEFAULT_GA_MEASUREMENT_ID = "G-BY77SN1QY3";
const DEFAULT_GOOGLE_SITE_VERIFICATION = "8gGlw21lr4PFNFJbNBkDMwGGRMb1utIOnrLZMjvZaEo";

export const env = {
  googleSiteVerification: () => process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || DEFAULT_GOOGLE_SITE_VERIFICATION,
  bingSiteVerification: () => process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ?? "",
  gaMeasurementId: () => process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_MEASUREMENT_ID,
};
