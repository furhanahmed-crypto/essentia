import type { MetadataRoute } from "next";
import { BRAND } from "@/constants/brand";
import services from "@/constants/services/services.json";
import { ROUTES, servicePath } from "@/constants/routes";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    ROUTES.home,
    ROUTES.about,
    ROUTES.services,
    ROUTES.packages,
    ROUTES.contact,
    ...services.map((service) => servicePath(service.slug)),
  ];
  return pages.map((path) => ({ url: new URL(path, BRAND.url).toString() }));
}
