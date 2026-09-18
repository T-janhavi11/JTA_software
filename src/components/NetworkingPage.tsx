"use client";

import { motion } from "framer-motion";
import { NETWORKING } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MeetingGridVisual from "./MeetingGridVisual";

export default function NetworkingPage() {
  return (
    <main className="flex-1">
      <section id="join-our-events" className="relative pt-28 pb-16 md:pt-32 md:pb-20 overflow-x-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 max-w-3xl min-[900px]:max-w-none"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{NETWORKING.eyebrow}</span>
            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.08] text-ink">
              {NETWORKING.title}
            </h1>
            <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">{NETWORKING.intro}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <MeetingGridVisual />
          </motion.div>
        </div>
      </section>

      <section id="what-happens" className="relative py-20 md:py-28 border-t border-emerald/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
          <SectionHeading eyebrow={NETWORKING.formatsEyebrow} title={NETWORKING.formatsTitle} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {NETWORKING.formats.map((format, i) => (
              <motion.article
                key={format.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="flex flex-col gap-3 rounded-2xl border border-emerald/20 raised-panel p-6 md:p-7"
              >
                <span className="mono-label text-[11px] text-emerald">{format.number}</span>
                <h2 className="text-xl md:text-2xl font-bold text-ink">{format.title}</h2>
                <p className="text-sm md:text-base font-light text-ink/65 leading-relaxed">{format.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-20 md:py-28 border-t border-emerald/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-10">
          <SectionHeading
            eyebrow={NETWORKING.exchangeEyebrow}
            title={NETWORKING.exchangeTitle}
            copy={NETWORKING.exchangeCopy}
          />
          <div className="flex flex-wrap gap-3">
            {NETWORKING.topics.map((topic, i) => (
              <motion.span
                key={topic}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="mono-label text-[11px] text-ink/70 border border-emerald/25 rounded-full px-4 py-2.5"
              >
                {topic}
              </motion.span>
            ))}
          </div>
        </div>
      </section>

      <section id="upcoming-events" className="relative py-24 md:py-32 border-t border-emerald/10">
        <div className="mx-auto max-w-3xl px-5 md:px-8 flex flex-col gap-6">
          <span className="mono-label section-num">{NETWORKING.upcomingEyebrow}</span>
          <h2 className="text-3xl sm:text-4xl md:text-[2.75rem] font-extrabold leading-[1.1] text-ink">
            {NETWORKING.upcomingTitle}
          </h2>
          <p className="text-base md:text-lg font-light text-ink/65 leading-relaxed">{NETWORKING.upcomingCopy}</p>
        </div>
      </section>
    </main>
  );
}
