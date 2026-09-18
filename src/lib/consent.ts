export const CONSENT_STORAGE_KEY = "jta-cookie-consent";
export const CONSENT_CHANGE_EVENT = "jta-consent-change";
export const CONSENT_OPEN_SETTINGS_EVENT = "jta-consent-open-settings";
export const CONSENT_CALENDLY_EVENT = "jta-consent-calendly";

export type CookieConsentState = {
  necessary: true;
  functional: boolean;
  analytics: boolean;
  updatedAt: number;
};

function canUseStorage() {
  return typeof window !== "undefined";
}

export function defaultConsent(): CookieConsentState {
  return {
    necessary: true,
    functional: false,
    analytics: false,
    updatedAt: Date.now(),
  };
}

export function readConsent(): CookieConsentState | null {
  if (!canUseStorage()) return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentState>;
    if (typeof parsed?.functional !== "boolean" || typeof parsed?.analytics !== "boolean") return null;
    return {
      necessary: true,
      functional: parsed.functional,
      analytics: parsed.analytics,
      updatedAt: typeof parsed.updatedAt === "number" ? parsed.updatedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

export function writeConsent(next: Pick<CookieConsentState, "functional" | "analytics">) {
  if (!canUseStorage()) return;
  const value: CookieConsentState = {
    necessary: true,
    functional: next.functional,
    analytics: next.analytics,
    updatedAt: Date.now(),
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage may be unavailable; UI still updates for this session.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: value }));
}

export function hasFunctionalConsent() {
  return readConsent()?.functional === true;
}

export function openCookieSettings() {
  if (!canUseStorage()) return;
  window.dispatchEvent(new Event(CONSENT_OPEN_SETTINGS_EVENT));
}

export function requestCalendlyConsent() {
  if (!canUseStorage()) return;
  window.dispatchEvent(new Event(CONSENT_CALENDLY_EVENT));
}
