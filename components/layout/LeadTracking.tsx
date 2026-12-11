"use client";

import { useEffect } from "react";

type Gtag = (command: "event", name: string, params: Record<string, string>) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

const WHATSAPP_PREFIX = "https://wa.me/";
const TEL_PREFIX = "tel:";
/** Wrap an enquiry CTA in an element with this attribute to also log a `generate_lead`. */
const LEAD_ATTRIBUTE = "data-ga-lead";

function sendEvent(name: string, params: Record<string, string>) {
  window.gtag?.("event", name, params);
}

function trackClick(event: MouseEvent) {
  if (!(event.target instanceof Element)) return;
  const link = event.target.closest("a[href]");
  if (!link) return;

  const href = link.getAttribute("href") ?? "";
  const pagePath = window.location.pathname;
  if (href.startsWith(WHATSAPP_PREFIX)) sendEvent("whatsapp_click", { link_url: href, page_path: pagePath });
  if (href.startsWith(TEL_PREFIX)) sendEvent("call_click", { link_url: href, page_path: pagePath });

  const lead = link.closest(`[${LEAD_ATTRIBUTE}]`)?.getAttribute(LEAD_ATTRIBUTE);
  if (lead) sendEvent("generate_lead", { form_name: lead });
}

// GA4 key events for the main CTAs: WhatsApp, call, and the contact-page enquiry. One listener on
// the document covers every button, including ones added later, without touching each component.
export function LeadTracking() {
  useEffect(() => {
    document.addEventListener("click", trackClick, { capture: true });
    return () => document.removeEventListener("click", trackClick, { capture: true });
  }, []);
  return null;
}
