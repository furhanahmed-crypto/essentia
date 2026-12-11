import type { MetadataRoute } from "next";
import services from "@/constants/services/services.json";
import { ROUTES, servicePath } from "@/constants/routes";
import { pageUrl } from "@/utils/siteUrl";

export const dynamic = "force-static";

// Static export: the sitemap is written at build time, so lastmod is the date of the deploy.
const BUILT_AT = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ROUTES.home,
    ROUTES.about,
    ROUTES.services,
    ...services.map((service) => servicePath(service.slug)),
    ROUTES.packages,
    ROUTES.contact,
  ];
  return pages.map((path) => ({ url: pageUrl(path), lastModified: BUILT_AT }));
}
