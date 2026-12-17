"use client";

import { motion } from "framer-motion";
import { BOOKING_URL, NETWORKING } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MeetingGridVisual from "./MeetingGridVisual";
import MagneticButton from "./MagneticButton";
import MascotStage from "./fx/MascotStage";
import KineticCube from "./fx/KineticCube";
import AnimatedLogoMark from "./fx/AnimatedLogoMark";

const FORMAT_CUBES = ["emerald", "orange", "ivory", "obsidian"] as const;

export default function NetworkingPage() {
  return (
    <main className="flex-1">
      <section id="join-our-events" className="relative overflow-x-hidden pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-3xl flex-col gap-5 min-[900px]:max-w-none"
          >
            <AnimatedLogoMark className="w-[7rem] sm:w-[8rem]" />
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">{NETWORKING.eyebrow}</span>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl md:text-[3.25rem]">
              {NETWORKING.title}
            </h1>
            <p className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{NETWORKING.intro}</p>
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

      <section id="what-happens" className="relative border-t border-emerald/12 py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
          <SectionHeading eyebrow={NETWORKING.formatsEyebrow} title={NETWORKING.formatsTitle} />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {NETWORKING.formats.map((format, i) => (
              <motion.article
                key={format.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
                className="group flex flex-col gap-3 rounded-2xl border border-emerald/20 raised-panel raised-panel-60 p-6 shadow-[0_8px_24px_rgba(21,24,32,0.04)] transition-colors hover:border-emerald/50 md:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="mono-label text-[11px] text-emerald">{format.number}</span>
                  <KineticCube
                    variant={FORMAT_CUBES[i % FORMAT_CUBES.length]}
                    size={26}
                    className="transition-transform duration-300 group-hover:rotate-6"
                  />
                </div>
                <h2 className="text-xl font-bold text-ink md:text-2xl">{format.title}</h2>
                <p className="text-sm font-light leading-relaxed text-ink/65 md:text-base">{format.copy}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative border-t border-emerald/12 py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
          <SectionHeading
            eyebrow={NETWORKING.exchangeEyebrow}
            title={NETWORKING.exchangeTitle}
            copy={NETWORKING.exchangeCopy}
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {NETWORKING.topics.map((topic, i) => (
              <motion.div
                key={topic}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3, scale: 1.02 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: i * 0.03 }}
                className="flex items-center gap-2.5 rounded-xl border border-emerald/22 raised-panel raised-panel-60 px-4 py-3.5 transition-colors hover:border-orange/45"
              >
                <span className={`h-2 w-2 shrink-0 rounded-full ${i % 3 === 0 ? "bg-orange" : "bg-emerald"}`} />
                <span className="mono-label text-[11px] text-ink/80">{topic}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="upcoming-events" className="relative border-t border-emerald/12 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-emerald/20 raised-panel raised-panel-60 p-8 md:grid-cols-12 md:p-12">
            <div className="mx-auto w-44 md:col-span-4 md:w-52">
              <MascotStage pose="orb" bubble="Next series soon" />
            </div>
            <div className="flex flex-col gap-5 md:col-span-8">
              <span className="mono-label section-num">{NETWORKING.upcomingEyebrow}</span>
              <h2 className="text-3xl font-extrabold leading-[1.1] text-ink sm:text-4xl md:text-[2.65rem]">
                {NETWORKING.upcomingTitle}
              </h2>
              <p className="max-w-2xl text-base font-light leading-relaxed text-ink/68 md:text-lg">
                {NETWORKING.upcomingCopy}
              </p>
              <div className="pt-1">
                <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="JOIN">
                  Book a Consultation
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
