// Google Analytics 4 measurement ID, set in Vercel as NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXXXXX).
// When it's not set, no analytics code loads and track() does nothing.
export const gaId = process.env.NEXT_PUBLIC_GA_ID;

type GtagParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: GtagParams) => void;
  }
}

// Send a GA4 event. Safe to call when analytics isn't loaded.
export function track(name: string, params?: GtagParams) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", name, params);
  }
}
