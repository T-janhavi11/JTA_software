"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BOOKING_URL, PROGRESS, RESEARCH_PATH } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";

export default function Experience() {
  const bookingHref = BOOKING_URL.startsWith("#") ? `/${BOOKING_URL}` : BOOKING_URL;
  const { experience } = PROGRESS;

  return (
    <section id="experience" className="relative py-24 md:py-28 border-t border-emerald/10">
      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
        <SectionHeading eyebrow={experience.eyebrow} title={experience.title} copy={experience.intro} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {experience.cards.map((card, i) => (
            <motion.article
              key={card.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              className="group relative flex h-full min-w-0 flex-col gap-3 bg-white border border-emerald/35 p-6 md:p-7"
            >
              <span
                className="h-2 w-2 rounded-full bg-emerald transition-colors duration-300 group-hover:bg-orange group-hover:shadow-[0_0_8px_rgba(244,122,42,0.75)]"
                aria-hidden="true"
              />
              <span className="mono-label text-[11px] text-emerald">{card.label}</span>
              <h3 className="text-lg font-bold text-obsidian leading-snug">{card.org}</h3>
              <p className="text-sm font-normal text-obsidian/80 leading-relaxed">{card.copy}</p>
            </motion.article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
          <Link
            href={RESEARCH_PATH}
            data-cursor="READ"
            className="w-fit text-sm font-medium text-ink/75 hover:text-ink border-b border-emerald/40 pb-0.5 transition-colors focus-ring"
          >
            Explore our research
          </Link>
          <MagneticButton href={bookingHref} variant="primary" cursorLabel="BOOK">
            Book a Consultation
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
