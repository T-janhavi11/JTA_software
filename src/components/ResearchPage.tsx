"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, RESEARCH } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import MascotStage from "./fx/MascotStage";
import KineticCube from "./fx/KineticCube";

type Paper = (typeof RESEARCH.papers)[number];

const FILTER_TOPICS = [
  "All",
  "Machine Learning",
  "Time Series",
  "Geospatial AI",
  "Optimisation",
  "Cybersecurity",
] as const;

function PaperCard({ paper, index }: { paper: Paper; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex h-full min-w-0 flex-col gap-3.5 overflow-hidden rounded-2xl border border-emerald/25 raised-panel raised-panel-60 py-6 pr-6 pl-7 shadow-[0_10px_26px_rgba(21,24,32,0.05)] transition-colors hover:border-emerald/55"
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-emerald transition-colors group-hover:bg-orange" aria-hidden="true" />
      <span className="paper-fold" aria-hidden="true" />

      <div className="flex items-baseline justify-between gap-3 pr-4">
        <span className="mono-label text-[11px] text-emerald">{number} / PAPER</span>
        <span className="rounded-full border border-emerald/20 bg-surface-raised/80 px-2.5 py-0.5 font-mono text-[10px] text-ink/75">
          {paper.year}
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <p className="break-words font-mono text-[11px] uppercase leading-snug tracking-[0.08em] text-ink/60">
          {paper.venue}
        </p>
        <h2 className="break-words text-[1.05rem] font-extrabold leading-snug text-ink md:text-xl">
          {paper.title}
        </h2>
        <p className="break-words text-sm font-light leading-relaxed text-ink/72">{paper.description}</p>
      </div>

      <div className="mt-auto flex min-w-0 flex-col gap-3.5 pt-2">
        <ul className="flex flex-wrap gap-1.5">
          {paper.tags.map((tag) => (
            <li
              key={tag}
              className="mono-label rounded-full border border-emerald/35 bg-surface px-2.5 py-0.5 text-[10px] text-ink/80"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={paper.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="READ"
          aria-label={`Read publication: ${paper.title}`}
          className="mono-label w-fit max-w-full text-[11px] text-ink transition-colors hover:text-emerald focus-ring"
        >
          Read publication
          <span className="ml-1.5 inline-block text-orange transition-transform duration-300 group-hover:translate-x-[3px] group-hover:-translate-y-[2px]">
            ↗
          </span>
        </a>
      </div>
    </motion.article>
  );
}

export default function ResearchPage() {
  const [topic, setTopic] = useState<(typeof FILTER_TOPICS)[number]>("All");

  const filtered = useMemo(() => {
    if (topic === "All") return RESEARCH.papers;
    return RESEARCH.papers.filter((p) => p.tags.some((t) => t.toLowerCase() === topic.toLowerCase()));
  }, [topic]);

  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-14 md:pt-32 md:pb-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 md:px-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-3xl flex-col gap-5 lg:col-span-7"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{RESEARCH.eyebrow}</span>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl md:text-[3.25rem]">
              {RESEARCH.heading.map((part) => (
                <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                  {part.text}
                </span>
              ))}
            </h1>
            <p className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{RESEARCH.intro}</p>
            <p className="border-l-2 border-emerald/35 pl-4 text-sm font-light leading-relaxed text-ink/55">
              {RESEARCH.byline}
            </p>
          </motion.div>

          {/* Right: 3D JTA companion exploring research papers */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[340px] lg:col-span-5"
          >
            <MascotStage pose="hero" bubble={`${RESEARCH.papers.length} Published Papers`} />
            <div className="pointer-events-none absolute -bottom-2 left-2 flex items-center gap-2 rounded-full border border-emerald/25 bg-surface/95 px-3 py-1 shadow-sm">
              <KineticCube variant="emerald" size={16} />
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/75">
                Forecasting · ML · Data
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      <section id="publications" className="relative border-t border-emerald/12 py-14 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 md:px-8">
          {/* Interactive spring topic filter */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_TOPICS.map((item) => {
              const active = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTopic(item)}
                  data-cursor="FILTER"
                  aria-pressed={active}
                  className="relative rounded-full px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors focus-ring"
                >
                  {active && (
                    <motion.span
                      layoutId="research-filter-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full border border-emerald/45 bg-surface-raised shadow-sm"
                    />
                  )}
                  <span className={`relative z-10 ${active ? "font-semibold text-orange" : "text-ink/60 hover:text-ink"}`}>
                    {item}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div layout className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
            <AnimatePresence mode="popLayout">
              {filtered.map((paper, i) => (
                <PaperCard key={paper.key} paper={paper} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>

          <div className="pt-6">
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
