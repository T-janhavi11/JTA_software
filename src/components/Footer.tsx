import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/constants";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-emerald/10 bg-surface">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-[1.3fr_1fr_1fr_1fr] gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Image src="/jta-icon-128.png" alt="JTA Software" width={26} height={19} className="h-5 w-auto" />
              <span className="font-mono text-xs tracking-[0.14em] text-ink">JTA SOFTWARE</span>
            </div>
            <p className="mono-label text-[11px] text-ink/45">AI, Automation &amp; Software</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="mono-label text-[10px] text-ink/35">MENU</span>
            <Link href="#services" className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Services
            </Link>
            <Link href="#work" className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Work
            </Link>
            <a href={BOOKING_URL} className="text-sm text-ink/60 hover:text-ink transition-colors focus-ring w-fit">
              Book a Consultation
            </a>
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
            <span className="mono-label text-[10px] text-ink/35">LEGAL</span>
            <span className="text-sm text-ink/40">Privacy Policy</span>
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
