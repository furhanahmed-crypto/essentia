import { cn } from "cn";
import { BRAND } from "@/constants/brand";

interface ContactMapProps {
  title: string;
  className?: string;
}

/** Embedded Google Map of the Attapur lounge (GBP pin). */
export function ContactMap({ title, className }: ContactMapProps) {
  return (
    <figure className={cn("m-0 overflow-hidden border border-line bg-mist", className)}>
      <iframe
        title={title}
        src={BRAND.mapsEmbedUrl}
        className="aspect-[16/10] w-full border-0 md:aspect-[21/9]"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
      <figcaption className="sr-only">{title}</figcaption>
    </figure>
  );
}
