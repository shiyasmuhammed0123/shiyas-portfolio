"use client";

import Script from "next/script";
import { useEffect } from "react";
import { gaId, track } from "@/lib/analytics";

// Loads GA4 (only when NEXT_PUBLIC_GA_ID is set) and records clicks on
// contact links as events, so they can be marked as conversions in GA4.
export default function Analytics() {
  useEffect(() => {
    if (!gaId) return;
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href") ?? "";
      const placement = link?.closest("section, footer, header")?.id || "page";
      if (href.startsWith("mailto:")) {
        track("contact_email_click", { placement });
      } else if (href.includes("wa.me")) {
        track("contact_whatsapp_click", { placement });
      } else if (href.includes("linkedin.com") || href.includes("instagram.com")) {
        track("social_click", {
          network: href.includes("linkedin") ? "linkedin" : "instagram",
          placement,
        });
      }
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!gaId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
        strategy="afterInteractive"
      />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  );
}
