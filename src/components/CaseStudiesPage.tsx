"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, CASE_STUDIES } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import AnimatedLogoMark from "./fx/AnimatedLogoMark";
import MascotStage from "./fx/MascotStage";
import KineticCube from "./fx/KineticCube";

type CaseStudy = (typeof CASE_STUDIES.cases)[number];

function isDesktop() {
  return window.matchMedia("(min-width: 768px)").matches;
}

export default function CaseStudiesPage() {
  const [openId, setOpenId] = useState<string | null>(null);
  const buttonsRef = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    const matched = CASE_STUDIES.cases.some((item) => item.id === hash) ? hash : null;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpenId(matched ?? (isDesktop() ? CASE_STUDIES.cases[0].id : null));
    if (matched) {
      window.requestAnimationFrame(() => {
        document.getElementById(matched)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    const onHash = () => {
      const next = window.location.hash.replace(/^#/, "");
      if (CASE_STUDIES.cases.some((item) => item.id === next)) {
        setOpenId(next);
        window.requestAnimationFrame(() => {
          document.getElementById(next)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const toggle = (id: string) => {
    setOpenId((current) => {
      const next = current === id ? null : id;
      const url = next ? `${window.location.pathname}#${next}` : window.location.pathname;
      window.history.replaceState(null, "", url);
      return next;
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = CASE_STUDIES.cases.length - 1;
    let next = index;
    if (event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    buttonsRef.current[next]?.focus();
  };

  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-3xl flex-col gap-5 lg:col-span-7"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{CASE_STUDIES.eyebrow}</span>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl md:text-[3.25rem]">
              {CASE_STUDIES.heading}
            </h1>
            <p className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{CASE_STUDIES.intro}</p>
            <p className="border-l-2 border-emerald/35 pl-4 text-sm font-light leading-relaxed text-ink/55">
              {CASE_STUDIES.disclosure}
            </p>
          </motion.div>

          {/* Right: Animated JTA Logo + Production AI breakdown card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5 rounded-3xl border border-emerald/20 raised-panel raised-panel-60 p-7 lg:col-span-5"
          >
            <AnimatedLogoMark className="w-[9.5rem]" />
            <div className="grid w-full grid-cols-3 gap-2 border-t border-emerald/12 pt-4 text-center">
              {[
                { num: "06", label: "Studies" },
                { num: "6", label: "Sectors" },
                { num: "100%", label: "Real AI" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col gap-0.5">
                  <span className="font-mono text-base font-bold text-orange">{s.num}</span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-20 md:pb-24">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 md:px-8">
          {CASE_STUDIES.cases.map((item, index) => (
            <CaseStudyAccordion
              key={item.id}
              item={item}
              open={openId === item.id}
              onToggle={() => toggle(item.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              buttonRef={(el) => {
                buttonsRef.current[index] = el;
              }}
            />
          ))}
        </div>
      </section>

      {/* Contrast closing studio card with 3D JTA companion */}
      <section className="relative overflow-hidden bg-surface-inverse py-20 text-ink-inverse md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-12 md:px-8">
          <div className="mx-auto w-44 md:col-span-4 md:w-52">
            <MascotStage pose="orb" inverse />
          </div>
          <div className="flex flex-col gap-5 md:col-span-8">
            <span className="mono-label text-[11px]" style={{ color: "#008F78" }}>
              APPLY IT TO YOUR BUSINESS
            </span>
            <h2 className="text-3xl font-extrabold leading-[1.12] text-ink-inverse sm:text-4xl md:text-[2.5rem]">
              {CASE_STUDIES.closeHeading}
            </h2>
            <p className="max-w-2xl text-base font-light leading-relaxed text-ink-inverse/70 md:text-lg">
              {CASE_STUDIES.closeCopy}
            </p>
            <div className="pt-1">
              <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
                Book a Consultation
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function CaseStudyAccordion({
  item,
  open,
  onToggle,
  onKeyDown,
  buttonRef,
}: {
  item: CaseStudy;
  open: boolean;
  onToggle: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef: (el: HTMLButtonElement | null) => void;
}) {
  const panelId = `${item.id}-panel`;

  return (
    <article
      id={item.id}
      data-nav-section
      className={`relative overflow-hidden rounded-2xl border transition-all duration-300 raised-panel ${
        open ? "border-emerald/45 shadow-[0_14px_34px_rgba(21,24,32,0.06)]" : "border-emerald/18 hover:border-emerald/35"
      }`}
    >
      {open && <span className="pointer-events-none absolute inset-y-3 left-0 w-1 rounded-r-full bg-orange" aria-hidden />}

      <h2>
        <button
          ref={buttonRef}
          type="button"
          id={`${item.id}-trigger`}
          aria-expanded={open}
          aria-controls={panelId}
          data-cursor="OPEN"
          onClick={onToggle}
          onKeyDown={onKeyDown}
          className="w-full rounded-2xl px-5 py-5 text-left focus-ring md:px-7 md:py-6"
        >
          <span className="flex items-start gap-4">
            <span className={`mono-label pt-0.5 text-[11px] ${open ? "text-orange" : "text-emerald"}`}>
              {item.number}
            </span>
            <span className="grid min-w-0 flex-1 grid-cols-1 gap-1.5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1.3fr)] md:gap-5">
              <span className="flex items-center gap-2 text-lg font-extrabold leading-snug text-ink md:text-xl">
                {item.company}
              </span>
              <span className="mono-label text-[11px] leading-relaxed text-emerald">{item.industry}</span>
              <span className="text-sm font-light leading-relaxed text-ink/65">{item.useCase}</span>
              <span className="text-sm font-light leading-relaxed text-ink/80">{item.impact}</span>
            </span>
            <span
              className={`font-mono text-lg leading-none transition-transform duration-300 ${
                open ? "rotate-45 text-orange" : "text-emerald"
              }`}
              aria-hidden="true"
            >
              +
            </span>
          </span>
        </button>
      </h2>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={`${item.id}-trigger`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="flex max-w-4xl flex-col gap-5 px-5 pb-7 md:px-7 md:pb-8 md:pl-[4.75rem]">
              <Detail label="The challenge" body={item.challenge} />
              <Detail label={item.builtLabel} body={item.built} />
              <div className="flex flex-col gap-2">
                <p className="mono-label text-[11px] text-emerald">Publicly disclosed technology</p>
                <p className="text-sm font-light leading-relaxed text-ink/70 md:text-base">{item.technology}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {item.techTags.map((tag) => (
                    <li
                      key={tag}
                      className="mono-label flex items-center gap-1.5 rounded-full border border-emerald/30 px-2.5 py-0.5 text-[10px] text-emerald"
                    >
                      <KineticCube variant="emerald" size={12} />
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
              <Detail label="How it works" body={item.how} />
              <Detail label="Business impact" body={item.businessImpact} />
              <Detail label="What it demonstrates" body={item.demonstrates} />
              <a
                href={item.source}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="READ"
                className="mono-label w-fit text-[11px] text-ink transition-colors hover:text-emerald focus-ring"
              >
                Source: {item.sourceLabel}
                <span className="ml-1.5 text-orange">↗</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

function Detail({ label, body }: { label: string; body: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="mono-label text-[11px] text-emerald">{label}</p>
      <p className="text-sm font-light leading-relaxed text-ink/70 md:text-base">{body}</p>
    </div>
  );
}
