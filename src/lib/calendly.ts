import { BOOKING_URL } from "@/lib/constants";

export const CALENDLY_ORIGIN = "https://calendly.com";

type CalendlyApi = {
  initPopupWidget: (options: { url: string }) => void;
};

declare global {
  interface Window {
    Calendly?: CalendlyApi;
  }
}

export function isCalendlyUrl(href: string) {
  return href.startsWith(`${CALENDLY_ORIGIN}/`);
}

export function openCalendly(url: string = BOOKING_URL) {
  if (typeof window === "undefined") return;

  const popupUrl = url.includes("?") ? `${url}&primary_color=008F78` : `${url}?primary_color=008F78`;

  if (typeof window.Calendly?.initPopupWidget === "function") {
    window.Calendly.initPopupWidget({ url: popupUrl });
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
}

export function whenCalendlyReady(timeoutMs = 8000) {
  return new Promise<boolean>((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    if (typeof window.Calendly?.initPopupWidget === "function") {
      resolve(true);
      return;
    }

    const started = Date.now();
    const timer = window.setInterval(() => {
      if (typeof window.Calendly?.initPopupWidget === "function") {
        window.clearInterval(timer);
        resolve(true);
        return;
      }
      if (Date.now() - started >= timeoutMs) {
        window.clearInterval(timer);
        resolve(false);
      }
    }, 50);
  });
}
