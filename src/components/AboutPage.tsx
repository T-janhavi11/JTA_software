"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT, BOOKING_URL } from "@/lib/constants";
import SectionHeading from "./SectionHeading";
import MagneticButton from "./MagneticButton";
import PrincipleOrbit from "./PrincipleOrbit";
import LocationsMap from "./LocationsMap";

export default function AboutPage() {
  return (
    <main className="flex-1">
      <section id="about-jta" className="relative pt-28 pb-16 md:pt-32 md:pb-20 min-[900px]:pt-28 min-[900px]:pb-16">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-10 min-[900px]:grid min-[900px]:grid-cols-2 min-[900px]:items-center min-[900px]:gap-10 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-5 max-w-3xl min-[900px]:max-w-none"
          >
            <span className="heading-accent" aria-hidden="true" />
            <span className="mono-label section-num">01 / ABOUT JTA</span>
            <h1 className="text-4xl sm:text-5xl md:text-[3.25rem] font-extrabold leading-[1.08] text-ink">
              {ABOUT.heading.map((part) => (
                <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
                  {part.text}
                </span>
              ))}
            </h1>
            <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed">{ABOUT.intro}</p>
          </motion.div>

          <PrincipleOrbit />
        </div>
      </section>

      <section id="what-we-do" className="relative py-20 md:py-28 border-t border-emerald/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
          <SectionHeading
            eyebrow={ABOUT.whatWeDo.eyebrow}
            title={ABOUT.whatWeDo.title}
            copy={ABOUT.whatWeDo.lead}
          />
          <p className="text-base md:text-lg font-light text-ink/65 leading-relaxed max-w-3xl -mt-4">
            {ABOUT.whatWeDo.body}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {ABOUT.whatWeDo.items.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex flex-col gap-2 border-t border-emerald/12 pt-5"
              >
                <h3 className="text-base md:text-lg font-bold text-ink">{item.title}</h3>
                <p className="text-sm md:text-base font-light text-ink/60 leading-relaxed">{item.copy}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-base md:text-lg font-light text-ink/70 leading-relaxed max-w-3xl">
            {ABOUT.whatWeDo.close}
          </p>
        </div>
      </section>

      <section id="founder" className="relative py-20 md:py-28 border-t border-emerald/10">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-12">
          <SectionHeading eyebrow={ABOUT.founder.eyebrow} title={ABOUT.founder.title} />
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,18rem)_1fr] xl:grid-cols-[minmax(0,20rem)_1fr] gap-10 lg:gap-14 items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-[18rem] mx-auto lg:mx-0"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-emerald/25">
                <Image
                  src={ABOUT.founder.photo}
                  alt={ABOUT.founder.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 18rem, 20rem"
                  className="object-cover object-[center_top]"
                />
                <span className="pointer-events-none absolute inset-0 rounded-lg shadow-[inset_0_0_0_1px_rgba(0,143,120,0.18)]" />
                <span className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t border-l border-emerald/55" />
                <span className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 border-b border-r border-emerald/55" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="flex flex-col gap-5 max-w-2xl"
            >
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-extrabold text-ink">{ABOUT.founder.name}</h3>
                <p className="mono-label text-[11px] text-emerald">{ABOUT.founder.role}</p>
              </div>
              {ABOUT.founder.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="text-sm md:text-base font-light text-ink/65 leading-relaxed">
                  {paragraph}
                </p>
              ))}
              <blockquote className="border-l-2 border-emerald/40 pl-4 md:pl-5 text-sm md:text-base font-light text-ink/75 leading-relaxed italic">
                “{ABOUT.founder.statement}”
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="locations" className="relative py-20 md:py-28 border-t border-emerald/10 bg-white text-obsidian">
        <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col gap-10">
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
