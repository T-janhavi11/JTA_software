"use client";

import { openCookieSettings } from "@/lib/consent";
import { COOKIE_CONSENT } from "@/lib/constants";

export default function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => openCookieSettings()}>
      {COOKIE_CONSENT.settingsLink}
    </button>
  );
}
