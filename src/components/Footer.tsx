import Image from "next/image";
import Link from "next/link";
import { ABOUT_PATH, CASE_STUDIES_PATH, CONTACT_EMAIL, COOKIE_POLICY_PATH, JTA_LOCATIONS, LINKEDIN_URL, NETWORKING_PATH, PROGRESS_PATH, RESEARCH_PATH } from "@/lib/constants";
import BookingLink from "./BookingLink";
import CookieSettingsLink from "./CookieSettingsLink";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-emerald/10 bg-surface">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.35fr_1fr] gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Image src="/jta-icon-128.png" alt="JTA Software" width={26} height={19} className="h-5 w-auto" />
              <span className="font-mono text-xs tracking-[0.14em] text-ink">JTA SOFTWARE</span>
            </div>
            <p className="mono-label text-[11px] text-ink/45">AI, Automation &amp; Software</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-label text-[10px] text-ink/35">MENU</span>
            <Link href="/" className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Home
            </Link>
            <Link href={ABOUT_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              About
            </Link>
            <Link href={RESEARCH_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Research
            </Link>
            <Link href={CASE_STUDIES_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Case Studies
            </Link>
            <Link href={NETWORKING_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Networking
            </Link>
            <Link href={PROGRESS_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Progress
            </Link>
            <BookingLink className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Book a Consultation
            </BookingLink>
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-label text-[10px] text-ink/35">CONTACT</span>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit break-all">
              {CONTACT_EMAIL}
            </a>
            <a
              href={LINKEDIN_URL}
              className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit"
              target={LINKEDIN_URL !== "#" ? "_blank" : undefined}
              rel={LINKEDIN_URL !== "#" ? "noopener noreferrer" : undefined}
            >
              LinkedIn
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-label text-[10px] text-ink/35">OUR LOCATIONS</span>
            {JTA_LOCATIONS.map((place) => (
              <div key={place.key} className="flex flex-col gap-1">
                <span className="text-sm text-ink/70">
                  {place.city}
                  {place.hq ? " (HQ)" : ""}
                </span>
                {"addressLines" in place && place.addressLines ? (
                  <span className="text-xs font-light text-ink/45 leading-relaxed">{place.addressLines.join(", ")}</span>
                ) : (
                  <span className="text-xs font-light text-ink/45">{place.country}</span>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-label text-[10px] text-ink/35">LEGAL</span>
            <Link href={COOKIE_POLICY_PATH} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Cookie Policy
            </Link>
            <CookieSettingsLink className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit text-left" />
            <span className="text-sm text-ink/40">Terms</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-emerald/10 pt-6">
          <span className="text-xs text-ink/35">&copy; {year} JTA Software. All rights reserved.</span>
          <span className="font-mono text-[11px] text-emerald/70">&lt;built_for_real_work /&gt;</span>
        </div>
      </div>
    </footer>
  );
}
