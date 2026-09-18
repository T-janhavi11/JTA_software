"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, COOKIE_CONSENT, COOKIE_POLICY_PATH } from "@/lib/constants";
import { openCalendly, whenCalendlyReady } from "@/lib/calendly";
import {
  CONSENT_CALENDLY_EVENT,
  CONSENT_OPEN_SETTINGS_EVENT,
  defaultConsent,
  readConsent,
  writeConsent,
  type CookieConsentState,
} from "@/lib/consent";

type Panel = "banner" | "settings" | "calendly" | null;

const copy = COOKIE_CONSENT;

function getFocusable(root: HTMLElement) {
  return [
    ...root.querySelectorAll<HTMLElement>(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
    ),
  ].filter((el) => !el.hasAttribute("disabled") && el.getAttribute("aria-hidden") !== "true");
}

function CookieSwitch({
  id,
  label,
  description,
  checked,
  locked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  locked?: boolean;
  onChange?: (next: boolean) => void;
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-t border-emerald/12 py-4 first:border-t-0 first:pt-0">
      <div className="min-w-0 flex flex-col gap-1.5">
        <div className="flex items-center gap-2">
          <span id={id} className="text-sm font-bold text-ink">
            {label}
          </span>
          {locked ? (
            <span className="mono-label text-[9px] text-orange">{copy.alwaysOn}</span>
          ) : null}
        </div>
        <p className="text-sm font-light text-ink/60 leading-relaxed">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-labelledby={id}
        aria-checked={checked}
        aria-disabled={locked || undefined}
        disabled={locked}
        onClick={() => {
          if (!locked) onChange?.(!checked);
        }}
        className={`relative mt-0.5 h-7 w-12 shrink-0 rounded-full border transition-colors focus-ring ${
          checked ? "border-emerald bg-emerald" : "border-emerald/40 bg-transparent"
        } ${locked ? "opacity-70 cursor-not-allowed" : ""}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </button>
    </div>
  );
}

export default function CookieConsent() {
  const titleId = useId();
  const copyId = useId();
  const necessaryId = useId();
  const functionalId = useId();
  const analyticsId = useId();
  const calendlyTitleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const [ready, setReady] = useState(false);
  const [consent, setConsent] = useState<CookieConsentState | null>(null);
  const [panel, setPanel] = useState<Panel>(null);
  const [draft, setDraft] = useState({ functional: false, analytics: false });
  const [openingCalendly, setOpeningCalendly] = useState(false);

  useEffect(() => {
    const stored = readConsent();
    // Consent is stored in localStorage and can only be read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setConsent(stored);
    setDraft({
      functional: stored?.functional ?? false,
      analytics: stored?.analytics ?? false,
    });
    setPanel(stored ? null : "banner");
    setReady(true);
  }, []);

  useEffect(() => {
    const onSettings = () => {
      restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      const stored = readConsent() ?? defaultConsent();
      setConsent(stored);
      setDraft({ functional: stored.functional, analytics: stored.analytics });
      setPanel("settings");
    };
    const onCalendly = () => {
      restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPanel("calendly");
    };
    window.addEventListener(CONSENT_OPEN_SETTINGS_EVENT, onSettings);
    window.addEventListener(CONSENT_CALENDLY_EVENT, onCalendly);
    return () => {
      window.removeEventListener(CONSENT_OPEN_SETTINGS_EVENT, onSettings);
      window.removeEventListener(CONSENT_CALENDLY_EVENT, onCalendly);
    };
  }, []);

  useEffect(() => {
    if (panel !== "settings" && panel !== "calendly") return;
    const root = panelRef.current;
    if (!root) return;
    const focusables = getFocusable(root);
    focusables[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpeningCalendly(false);
        setPanel(consent ? null : "banner");
        restoreFocusRef.current?.focus();
        restoreFocusRef.current = null;
        return;
      }
      const current = getFocusable(root);
      if (event.key !== "Tab" || current.length === 0) return;
      const first = current[0];
      const last = current[current.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [panel, consent]);

  useEffect(() => {
    const app = document.querySelector("[data-jta-app]");
    if (!(app instanceof HTMLElement)) return;
    const lock = panel === "settings" || panel === "calendly";
    app.inert = lock;
    return () => {
      app.inert = false;
    };
  }, [panel]);

  const persist = (next: { functional: boolean; analytics: boolean }) => {
    writeConsent(next);
    const stored = readConsent() ?? { ...defaultConsent(), ...next };
    setConsent(stored);
    setDraft({ functional: stored.functional, analytics: stored.analytics });
    setPanel(null);
    restoreFocusRef.current?.focus();
    restoreFocusRef.current = null;
  };

  const closePanel = () => {
    setOpeningCalendly(false);
    setPanel(consent ? null : "banner");
    restoreFocusRef.current?.focus();
    restoreFocusRef.current = null;
  };

  const enableFunctionalAndBook = async () => {
    setOpeningCalendly(true);
    writeConsent({ functional: true, analytics: consent?.analytics ?? draft.analytics });
    const stored = readConsent() ?? { ...defaultConsent(), functional: true, analytics: draft.analytics };
    setConsent(stored);
    setDraft({ functional: true, analytics: stored.analytics });
    await whenCalendlyReady();
    openCalendly(BOOKING_URL);
    setOpeningCalendly(false);
    setPanel(null);
    restoreFocusRef.current?.focus();
    restoreFocusRef.current = null;
  };

  if (!ready || !panel) return null;

  const isDialog = panel === "settings" || panel === "calendly";

  return (
    <AnimatePresence>
      <motion.div
        key={panel}
        ref={panelRef}
        role={isDialog ? "dialog" : "region"}
        aria-modal={isDialog || undefined}
        aria-labelledby={panel === "calendly" ? calendlyTitleId : titleId}
        aria-describedby={panel === "banner" || panel === "settings" ? copyId : undefined}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="cookie-card fixed inset-x-4 bottom-4 z-[70] mx-auto w-auto max-w-3xl rounded-2xl border border-emerald/30 shadow-[0_16px_40px_rgba(21,24,32,0.12)] md:inset-x-8"
      >
        <div className="flex flex-col gap-5 px-5 py-5 md:px-7 md:py-6">
          {panel === "banner" ? (
            <>
              <div className="flex flex-col gap-2">
                <span id={titleId} className="mono-label text-[10px] text-emerald">
                  {copy.bannerTitle}
                </span>
                <p id={copyId} className="text-sm font-light text-ink/75 leading-relaxed">
                  {copy.bannerCopy}{" "}
                  <Link href={COOKIE_POLICY_PATH} className="text-emerald underline-offset-2 hover:underline focus-ring">
                    {copy.policyLink}
                  </Link>
                </p>
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:flex-wrap sm:justify-end gap-2.5">
                <button
                  type="button"
                  className="focus-ring rounded-full border border-emerald/40 px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-ink hover:border-emerald hover:bg-emerald/10"
                  onClick={() => persist({ functional: false, analytics: false })}
                >
                  {copy.rejectOptional}
                </button>
                <button
                  type="button"
                  className="focus-ring rounded-full border border-emerald/40 px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-ink hover:border-emerald hover:bg-emerald/10"
                  onClick={() => {
                    restoreFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
                    setPanel("settings");
                  }}
                >
                  {copy.manageSettings}
                </button>
                <button
                  type="button"
                  className="focus-ring rounded-full bg-emerald px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-white hover:bg-[#00a589]"
                  onClick={() => persist({ functional: true, analytics: true })}
                >
                  {copy.acceptAll}
                </button>
              </div>
            </>
          ) : null}

          {panel === "settings" ? (
            <>
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h2 id={titleId} className="text-lg font-extrabold text-ink">
                    {copy.bannerTitle}
                  </h2>
                  <p id={copyId} className="text-sm font-light text-ink/70 leading-relaxed">
                    {copy.bannerCopy}
                  </p>
                </div>
                <button
                  type="button"
                  className="focus-ring mono-label text-[10px] text-ink/55 hover:text-ink p-1"
                  onClick={closePanel}
                >
                  {copy.closeSettings}
                </button>
              </div>
              <div>
                <CookieSwitch
                  id={necessaryId}
                  label={copy.necessaryTitle}
                  description={copy.necessaryCopy}
                  checked
                  locked
                />
                <CookieSwitch
                  id={functionalId}
                  label={copy.functionalTitle}
                  description={copy.functionalCopy}
                  checked={draft.functional}
                  onChange={(functional) => setDraft((current) => ({ ...current, functional }))}
                />
                <CookieSwitch
                  id={analyticsId}
                  label={copy.analyticsTitle}
                  description={copy.analyticsCopy}
                  checked={draft.analytics}
                  onChange={(analytics) => setDraft((current) => ({ ...current, analytics }))}
                />
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <Link
                  href={COOKIE_POLICY_PATH}
                  className="focus-ring self-center sm:mr-auto text-sm text-emerald underline-offset-2 hover:underline"
                >
                  {copy.policyLink}
                </Link>
                <button
                  type="button"
                  className="focus-ring rounded-full border border-emerald/40 px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-ink hover:border-emerald hover:bg-emerald/10"
                  onClick={() => persist({ functional: false, analytics: false })}
                >
                  {copy.rejectOptional}
                </button>
                <button
                  type="button"
                  className="focus-ring rounded-full bg-emerald px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-white hover:bg-[#00a589]"
                  onClick={() => persist(draft)}
                >
                  {copy.savePreferences}
                </button>
              </div>
            </>
          ) : null}

          {panel === "calendly" ? (
            <>
              <div className="flex flex-col gap-2">
                <span className="h-1 w-6 rounded-full bg-orange" aria-hidden="true" />
                <h2 id={calendlyTitleId} className="text-lg font-extrabold text-ink">
                  {copy.calendlyTitle}
                </h2>
                <p className="text-sm font-light text-ink/70 leading-relaxed">{copy.calendlyCopy}</p>
              </div>
              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
                <button
                  type="button"
                  className="focus-ring rounded-full border border-emerald/40 px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-ink hover:border-emerald hover:bg-emerald/10"
                  onClick={closePanel}
                  disabled={openingCalendly}
                >
                  {copy.cancel}
                </button>
                <button
                  type="button"
                  className="focus-ring rounded-full bg-emerald px-5 py-2.5 font-mono text-[11px] tracking-[0.08em] uppercase text-white hover:bg-[#00a589] disabled:opacity-60"
                  onClick={enableFunctionalAndBook}
                  disabled={openingCalendly}
                >
                  {copy.enableContinue}
                </button>
              </div>
            </>
          ) : null}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
