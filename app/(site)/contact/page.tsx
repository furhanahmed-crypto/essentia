import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactEnquire } from "@/components/contact/ContactEnquire";
import { ContactMap } from "@/components/contact/ContactMap";
import { PageHero } from "@/components/layout/PageHero";
import { Band } from "@/components/shared/editorial/Band";
import { LocationNote } from "@/components/shared/LocationNote";
import content from "@/constants/contact/content.json";
import { ROUTES } from "@/constants/routes";
import { pageMetadata } from "@/utils/seo";

export const metadata: Metadata = pageMetadata({
  title: content.seo.title,
  description: content.seo.description,
  path: ROUTES.contact,
});

export default function ContactPage() {
  const { hero, location } = content;
  return (
    <>
      <PageHero crumb={hero.crumb} label={hero.label} title={hero.title} lede={hero.lede} path={ROUTES.contact} />
      <Band tone="ivory" className="pt-0 md:pt-4">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <ContactDetails />
            <LocationNote label={location.label} text={location.text} className="mt-14" />
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactEnquire />
          </div>
        </div>
        <ContactMap title={location.mapLabel} className="mt-16 md:mt-20" />
      </Band>
    </>
  );
}
