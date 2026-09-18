"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, CASE_STUDIES } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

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
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 max-w-3xl"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{CASE_STUDIES.eyebrow}</span>
            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.08] text-ink">
              {CASE_STUDIES.heading}
            </h1>
            <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">{CASE_STUDIES.intro}</p>
            <p className="text-sm font-light text-ink/55 leading-relaxed border-l-2 border-emerald/35 pl-4">
              {CASE_STUDIES.disclosure}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-3">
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

      <section className="relative py-20 md:py-28 border-t border-emerald/10">
        <div className="mx-auto max-w-3xl px-5 md:px-8 flex flex-col gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-[2.5rem] font-extrabold leading-[1.12] text-ink">
            {CASE_STUDIES.closeHeading}
          </h2>
          <p className="text-base md:text-lg font-light text-ink/65 leading-relaxed">{CASE_STUDIES.closeCopy}</p>
          <div>
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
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
      className={`rounded-2xl border transition-colors duration-300 raised-panel ${
        open ? "border-emerald/45" : "border-emerald/18"
      }`}
    >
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
          className="w-full text-left px-5 py-5 md:px-7 md:py-6 focus-ring rounded-2xl"
        >
          <span className="flex items-start gap-4">
            <span className={`mono-label text-[11px] pt-0.5 ${open ? "text-orange" : "text-emerald"}`}>
              {item.number}
            </span>
            <span className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)_minmax(0,1.1fr)_minmax(0,1.3fr)] gap-1.5 md:gap-5">
              <span className="text-lg md:text-xl font-extrabold text-ink leading-snug">{item.company}</span>
              <span className="mono-label text-[11px] text-emerald leading-relaxed">{item.industry}</span>
              <span className="text-sm font-light text-ink/65 leading-relaxed">{item.useCase}</span>
              <span className="text-sm font-light text-ink/80 leading-relaxed">{item.impact}</span>
            </span>
            <span
              className={`font-mono text-lg text-emerald leading-none transition-transform duration-300 ${
                open ? "rotate-45" : ""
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
            <div className="px-5 pb-7 md:px-7 md:pb-8 md:pl-[4.75rem] flex flex-col gap-5 max-w-4xl">
              <Detail label="The challenge" body={item.challenge} />
              <Detail label={item.builtLabel} body={item.built} />
              <div className="flex flex-col gap-2">
                <p className="mono-label text-[11px] text-emerald">Publicly disclosed technology</p>
                <p className="text-sm md:text-base font-light text-ink/70 leading-relaxed">{item.technology}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {item.techTags.map((tag) => (
                    <li
                      key={tag}
                      className="mono-label text-[10px] text-emerald rounded-full border border-emerald/30 px-2.5 py-0.5"
                    >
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
                className="w-fit mono-label text-[11px] text-ink hover:text-emerald transition-colors focus-ring"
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
      <p className="text-sm md:text-base font-light text-ink/70 leading-relaxed">{body}</p>
    </div>
  );
}
