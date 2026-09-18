"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { CALENDLY_CSS, CALENDLY_JS } from "@/lib/constants";
import { CALENDLY_ORIGIN } from "@/lib/calendly";
import { CONSENT_CHANGE_EVENT, hasFunctionalConsent } from "@/lib/consent";

const CSS_ID = "calendly-widget-css";
const SCRIPT_ID = "calendly-widget-js";

function bindScheduledListener() {
  if (typeof window === "undefined") return;
  if (window.__jtaCalendlyListenerBound) return;
  window.__jtaCalendlyListenerBound = true;

  window.addEventListener("message", (event: MessageEvent) => {
    if (event.origin !== CALENDLY_ORIGIN) return;
    if (event.data?.event !== "calendly.event_scheduled") return;
  });
}

function ensureCalendlyCss() {
  if (document.getElementById(CSS_ID)) return;
  const link = document.createElement("link");
  link.id = CSS_ID;
  link.rel = "stylesheet";
  link.href = CALENDLY_CSS;
  document.head.appendChild(link);
}

declare global {
  interface Window {
    __jtaCalendlyListenerBound?: boolean;
  }
}

export default function CalendlyLoader() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const sync = () => setAllowed(hasFunctionalConsent());
    sync();
    window.addEventListener(CONSENT_CHANGE_EVENT, sync);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, sync);
  }, []);

  useEffect(() => {
    if (!allowed) return;
    bindScheduledListener();
    ensureCalendlyCss();
  }, [allowed]);

  if (!allowed) return null;

  return (
    <Script
      id={SCRIPT_ID}
      src={CALENDLY_JS}
      strategy="afterInteractive"
      onLoad={bindScheduledListener}
    />
  );
}
