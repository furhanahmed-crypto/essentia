import { cn } from "cn";
import { BRAND } from "@/constants/brand";

interface LocationNoteProps {
  label: string;
  text: string;
  className?: string;
}

/** Short Attapur address paragraph with a Maps link — used on home and contact. */
export function LocationNote({ label, text, className }: LocationNoteProps) {
  return (
    <aside className={cn("max-w-2xl", className)}>
      <p className="m-0 type-kicker tracking-[0.16em] text-ink/55 uppercase">{label}</p>
      <p className="mt-4 mb-0 text-sm leading-relaxed text-ink/80 md:text-base">
        {text}{" "}
        <a href={BRAND.mapsUrl} target="_blank" rel="noopener" className="link-draw text-accent-deep">
          Open in Google Maps ↗
        </a>
      </p>
    </aside>
  );
}
