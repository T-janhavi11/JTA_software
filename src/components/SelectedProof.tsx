"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CLIENT_EXAMPLES } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import KineticCube from "./fx/KineticCube";

const STORY_BEATS = [
  { key: "problem", label: "Problem", num: "01" },
  { key: "solution", label: "Solution", num: "02" },
  { key: "result", label: "Result", num: "03" },
  { key: "impact", label: "Impact", num: "04" },
] as const;

type BeatKey = (typeof STORY_BEATS)[number]["key"] | "all";

/** Subtle animated studio motif header for each client card */
function ProjectVisualStrip({ clientKey }: { clientKey: string }) {
  if (clientKey === "lexavant") {
    return (
      <div className="relative flex h-24 items-center justify-between overflow-hidden rounded-xl border border-emerald/15 bg-surface-raised/75 px-5">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <KineticCube variant="obsidian" size={34} />
          </motion.div>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 3.4, delay: 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <KineticCube variant="emerald" size={28} />
          </motion.div>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-12 rounded-full bg-ink/15" />
          <span className="h-2 w-7 rounded-full bg-emerald/60" />
          <span className="h-3 w-3 rounded-full bg-orange" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-24 items-center justify-between overflow-hidden rounded-xl border border-emerald/15 bg-surface-raised/75 px-5">
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            animate={{ scaleY: [0.55, 1.15, 0.55] }}
            transition={{ duration: 2.2, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
            className="h-8 w-2.5 rounded-full bg-emerald/70"
          />
        ))}
      </div>
      <motion.div
        animate={{ x: [-14, 14, -14] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
        className="flex items-center gap-2"
      >
        <span className="h-px w-10 bg-emerald/50" />
        <KineticCube variant="orange" size={30} />
      </motion.div>
      <span className="rounded-full bg-emerald/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald">
        Automated
      </span>
    </div>
  );
}

function ClientStoryCard({
  client,
  index,
}: {
  client: (typeof CLIENT_EXAMPLES)[number];
  index: number;
}) {
  const [beat, setBeat] = useState<BeatKey>("problem");

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between gap-6 rounded-3xl border border-emerald/20 raised-panel raised-panel-60 p-6 shadow-[0_12px_32px_rgba(21,24,32,0.05)] transition-colors hover:border-emerald/45 md:p-7"
    >
      <div className="flex flex-col gap-5">
        <ProjectVisualStrip clientKey={client.key} />

        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-xl font-extrabold tracking-tight text-ink md:text-2xl">{client.name}</h3>
          <span className="mono-label text-[10px] text-emerald">{client.category}</span>
        </div>

        <p className="text-sm font-light leading-relaxed text-ink/68">{client.description}</p>

        {/* Interactive sliding story-beat tabs */}
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-emerald/12 bg-surface-raised/65 p-1.5">
          {STORY_BEATS.map((b) => {
            const on = beat === b.key;
            return (
              <button
                key={b.key}
                type="button"
                onClick={() => setBeat(b.key)}
                data-cursor="STEP"
                className="relative rounded-lg px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors focus-ring"
              >
                {on && (
                  <motion.span
                    layoutId={`proof-tab-${client.key}`}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className="absolute inset-0 rounded-lg bg-surface shadow-sm"
                  />
                )}
                <span className={`relative z-10 ${on ? "font-semibold text-orange" : "text-ink/55 hover:text-ink"}`}>
                  {b.label}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setBeat("all")}
            data-cursor="ALL"
            className="relative ml-auto rounded-lg px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors focus-ring"
          >
            {beat === "all" && (
              <motion.span
                layoutId={`proof-tab-${client.key}`}
                transition={{ type: "spring", stiffness: 320, damping: 26 }}
                className="absolute inset-0 rounded-lg bg-surface shadow-sm"
              />
            )}
            <span className={`relative z-10 ${beat === "all" ? "font-semibold text-emerald" : "text-ink/45 hover:text-ink"}`}>
              All
            </span>
          </button>
        </div>

        {/* Animated beat content */}
        <div className="min-h-[92px] border-t border-emerald/10 pt-4">
          <AnimatePresence mode="wait">
            {beat === "all" ? (
              <motion.dl
                key="all"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-3"
              >
                {STORY_BEATS.map((f) => (
                  <div key={f.key} className="grid grid-cols-1 gap-1 sm:grid-cols-[5.5rem_1fr] sm:gap-3">
                    <dt className="mono-label pt-0.5 text-[9px] text-emerald">{f.label}</dt>
                    <dd className="text-sm font-light leading-relaxed text-ink/72">{client[f.key]}</dd>
                  </div>
                ))}
              </motion.dl>
            ) : (
              <motion.div
                key={beat}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-2"
              >
                <span className="mono-label text-[10px] text-emerald">
                  {STORY_BEATS.find((b) => b.key === beat)?.num} / {beat}
                </span>
                <p className="text-sm font-light leading-relaxed text-ink/80 md:text-[15px]">{client[beat]}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="pt-2">
        <MagneticButton href={client.href} variant="ghost" cursorLabel="VIEW" className="!px-5 !py-2.5 !text-[11px]">
          {client.cta}
        </MagneticButton>
      </div>
    </motion.article>
  );
}

export default function SelectedProof() {
  return (
    <section id="work" className="relative border-t border-emerald/12 py-24 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
        <SectionHeading
          eyebrow="05 / SELECTED PROOF"
          title="A glimpse of what our team can build."
          copy="Brand identity, web development and private operational systems — work that sits in production, not in a slide deck."
        />

        <div className="flex flex-col gap-5">
          <span className="mono-label text-[11px] text-ink/45">JTA client examples · step through each story</span>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CLIENT_EXAMPLES.map((client, i) => (
              <ClientStoryCard key={client.key} client={client} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
