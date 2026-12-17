"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT, BOOKING_URL } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import PrincipleOrbit from "./PrincipleOrbit";
import LocationsMap from "./LocationsMap";
import AnimatedLogoMark from "./fx/AnimatedLogoMark";
import MascotStage from "./fx/MascotStage";
import KineticCube from "./fx/KineticCube";

const CUBE_TONES = ["emerald", "orange", "ivory", "obsidian", "emerald"] as const;

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section id="about-jta" className="relative pt-28 pb-16 md:pt-32 md:pb-20 min-[900px]:pt-28 min-[900px]:pb-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex max-w-3xl flex-col gap-5 min-[900px]:max-w-none"
          >
            <AnimatedLogoMark className="w-[7.5rem] sm:w-[8.5rem]" />
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">01 / ABOUT JTA</span>
            <h1 className="text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl md:text-[3.25rem]">
              {ABOUT.heading.map((part) => (
                <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                  {part.text}
                </span>
              ))}
            </h1>
            <p className="text-base font-light leading-relaxed text-ink/70 md:text-lg">{ABOUT.intro}</p>
          </motion.div>

          <PrincipleOrbit />
        </div>
      </section>

      <section id="what-we-do" className="relative border-t border-emerald/12 py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
          <SectionHeading
            eyebrow={ABOUT.whatWeDo.eyebrow}
            title={ABOUT.whatWeDo.title}
            copy={ABOUT.whatWeDo.lead}
          />
          <p className="-mt-4 max-w-3xl text-base font-light leading-relaxed text-ink/65 md:text-lg">
            {ABOUT.whatWeDo.body}
          </p>

          {/* Tactile numbered studio cards with floating 3D cubes */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ABOUT.whatWeDo.items.map((item, i) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex flex-col gap-3 rounded-2xl border border-emerald/18 raised-panel raised-panel-60 p-6 shadow-[0_8px_24px_rgba(21,24,32,0.04)] transition-colors hover:border-emerald/45"
              >
                <div className="flex items-center justify-between">
                  <span className="section-num text-xs">0{i + 1}</span>
                  <KineticCube
                    variant={CUBE_TONES[i % CUBE_TONES.length]}
                    size={26}
                    className="transition-transform duration-300 group-hover:rotate-6"
                  />
                </div>
                <h3 className="text-base font-bold text-ink md:text-lg">{item.title}</h3>
                <p className="text-sm font-light leading-relaxed text-ink/65">{item.copy}</p>
              </motion.article>
            ))}

            {/* Closing companion story card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-emerald/25 bg-surface-raised/70 p-6 text-center"
            >
              <div className="w-40">
                <MascotStage pose="assemble" />
              </div>
              <p className="text-xs font-light leading-relaxed text-ink/75 md:text-sm">{ABOUT.whatWeDo.close}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="founder" className="relative border-t border-emerald/12 py-20 md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-12 px-5 md:px-8">
          <SectionHeading eyebrow={ABOUT.founder.eyebrow} title={ABOUT.founder.title} />
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-14 xl:grid-cols-[minmax(0,20rem)_1fr]">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="relative mx-auto w-full max-w-[18rem] lg:mx-0"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-emerald/25 shadow-[0_18px_40px_rgba(21,24,32,0.1)]">
                <Image
                  src={ABOUT.founder.photo}
                  alt={ABOUT.founder.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 18rem, 20rem"
                  className="object-cover object-[center_top]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_0_0_1px_rgba(0,143,120,0.18)]" />
                <span className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-emerald/60" />
                <span className="pointer-events-none absolute right-0 bottom-0 h-10 w-10 border-r-2 border-b-2 border-orange/60" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex max-w-2xl flex-col gap-5"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-extrabold text-ink">{ABOUT.founder.name}</h3>
                <p className="mono-label text-[11px] text-emerald">{ABOUT.founder.role}</p>
              </div>
              {ABOUT.founder.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-sm font-light leading-relaxed text-ink/68 md:text-base">
                  {paragraph}
                </p>
              ))}
              <blockquote className="rounded-2xl border border-emerald/20 bg-surface-raised/65 p-5 text-sm font-light italic leading-relaxed text-ink/80 md:p-6 md:text-base">
                <span className="mr-2 font-mono text-orange not-italic">&ldquo;</span>
                {ABOUT.founder.statement}
                <span className="ml-1 font-mono text-orange not-italic">&rdquo;</span>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="locations" className="relative border-t border-emerald/12 bg-white py-20 text-obsidian md:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 md:px-8">
          <SectionHeading
            eyebrow={ABOUT.locations.eyebrow}
            title={ABOUT.locations.title}
            copy={ABOUT.locations.copy}
            onLight
          />
          <LocationsMap />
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
