import { BRAND } from "@/constants/brand";

/** Absolute URL for a file on the site (images, logos): the path is kept as given. */
export const assetUrl = (path: string) => new URL(path, BRAND.url).toString();

/**
 * Absolute URL for a page, always with a trailing slash. The static export serves pages at
 * `/about/` and redirects `/about` there, so canonicals, schema and the sitemap must all use
 * the slashed form.
 */
export const pageUrl = (path: string) => {
  const slashed = path.endsWith("/") ? path : `${path}/`;
  return new URL(slashed, BRAND.url).toString();
};
