import { BRAND } from "@/constants/brand";
import { assetUrl, pageUrl } from "@/utils/siteUrl";

const SAME_AS = Object.values(BRAND.socials).filter(Boolean);
const ORG_ID = `${BRAND.url}/#organization`;

const ADDRESS = {
  "@type": "PostalAddress" as const,
  streetAddress: BRAND.address.street,
  addressLocality: BRAND.address.locality,
  addressRegion: BRAND.address.region,
  postalCode: BRAND.address.postalCode,
  addressCountry: "IN",
};

const OPENING_HOURS = [
  {
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: BRAND.openingHours.weekday.opens,
    closes: BRAND.openingHours.weekday.closes,
  },
  {
    "@type": "OpeningHoursSpecification" as const,
    dayOfWeek: ["Saturday", "Sunday"],
    opens: BRAND.openingHours.weekend.opens,
    closes: BRAND.openingHours.weekend.closes,
  },
];

export const organizationData = () => ({
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  "@id": ORG_ID,
  name: "Essentia – The Salon Lounge",
  alternateName: [BRAND.name, "Essentia Salon Lounge"],
  url: pageUrl("/"),
  logo: assetUrl(BRAND.logoMark),
  image: assetUrl(BRAND.shareImage),
  telephone: "+919644383838",
  address: ADDRESS,
  geo: {
    "@type": "GeoCoordinates",
    latitude: BRAND.geo.latitude,
    longitude: BRAND.geo.longitude,
  },
  openingHoursSpecification: OPENING_HOURS,
  areaServed: [...BRAND.areaServed],
  sameAs: SAME_AS,
});

export const websiteData = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: BRAND.fullName,
  alternateName: [BRAND.name],
  url: pageUrl("/"),
  publisher: { "@id": ORG_ID },
});

export const faqData = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

export const serviceData = (name: string, description: string, path: string) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name,
  description,
  url: pageUrl(path),
  provider: { "@id": ORG_ID },
  areaServed: [...BRAND.areaServed],
});

export type Crumb = { name: string; path: string };

export const breadcrumbData = (crumbs: Crumb[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [{ name: "Home", path: "/" }, ...crumbs].map((crumb, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: crumb.name,
    item: pageUrl(crumb.path),
  })),
});
