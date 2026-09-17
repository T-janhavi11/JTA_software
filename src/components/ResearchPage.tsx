"use client";

import { motion } from "framer-motion";
import { BOOKING_URL, RESEARCH } from "@/lib/constants";
import MagneticButton from "./MagneticButton";

type Paper = (typeof RESEARCH.papers)[number];

function PaperCard({ paper, index }: { paper: Paper; index: number }) {
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.45, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] } }}
      whileHover={{ y: -5, transition: { duration: 0.28, delay: 0, ease: [0.16, 1, 0.3, 1] } }}
      viewport={{ once: true, margin: "-40px" }}
      className="paper-card group relative flex h-full min-w-0 flex-col gap-3 pl-6 pr-5 py-5 md:pl-7 md:pr-6"
    >
      <span className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-emerald" aria-hidden="true" />
      <span className="paper-fold" aria-hidden="true" />

      <div className="flex items-baseline justify-between gap-3 pr-4">
        <span className="mono-label text-[11px] text-emerald">{number} / PAPER</span>
        <span className="mono-label text-[11px] text-obsidian/80">{paper.year}</span>
      </div>

      <div className="flex min-w-0 flex-col gap-2">
        <p className="font-mono text-[11px] tracking-[0.08em] uppercase text-obsidian/80 leading-snug break-words">
          {paper.venue}
        </p>
        <h2 className="text-[1.05rem] md:text-xl font-extrabold leading-snug text-obsidian break-words">{paper.title}</h2>
        <p className="text-sm font-normal text-obsidian/90 leading-relaxed break-words">{paper.description}</p>
      </div>

      <div className="mt-auto flex min-w-0 flex-col gap-3 pt-1">
        <ul className="flex flex-wrap gap-1.5">
          {paper.tags.map((tag) => (
            <li
              key={tag}
              className="mono-label text-[10px] text-obsidian rounded-full border border-emerald/50 bg-white px-2.5 py-0.5"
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
          className="w-fit max-w-full mono-label text-[11px] text-obsidian hover:text-obsidian transition-colors focus-ring"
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
  return (
    <main className="flex-1">
      <section className="relative pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 max-w-3xl"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{RESEARCH.eyebrow}</span>
            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.08] text-ink">
              {RESEARCH.heading.map((part) => (
                <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                  {part.text}
                </span>
              ))}
            </h1>
            <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">{RESEARCH.intro}</p>
            <p className="text-sm font-light text-ink/55 leading-relaxed">{RESEARCH.byline}</p>
          </motion.div>
        </div>
      </section>

      <section className="relative pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-stretch">
            {RESEARCH.papers.map((paper, i) => (
              <PaperCard key={paper.key} paper={paper} index={i} />
            ))}
          </div>
          <div className="mt-12 md:mt-16">
            <MagneticButton href={BOOKING_URL.startsWith("#") ? `/${BOOKING_URL}` : BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
          </div>
        </div>
      </section>
    </main>
  );
}
