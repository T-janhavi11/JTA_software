"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { BOOKING_URL, HERO_TAGLINES } from "@/lib/constants";
import MagneticButton from "./MagneticButton";
import RotatingLine from "./RotatingLine";
import AnimatedLogoMark from "./fx/AnimatedLogoMark";
import MascotStage from "./fx/MascotStage";
import KineticCube from "./fx/KineticCube";

const reveal = {
  hidden: { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, delay: 0.06 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function HeroTagline({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_TAGLINES.length);
    }, 4200);
    return () => clearInterval(interval);
  }, [active]);

  const tagline = HERO_TAGLINES[index];
  const isLongPhrase = tagline.key !== "jta";

  const renderLines = (item: (typeof HERO_TAGLINES)[number]) =>
    item.lines.map((line, lineIdx) => (
      <span key={lineIdx} className="block">
        {line.map((part) => (
          <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
            {part.text}
          </span>
        ))}
      </span>
    ));

  return (
    <h1
      className={`flex h-[5.1rem] flex-col justify-center font-extrabold leading-[1.1] tracking-tight text-ink sm:h-[5.9rem] md:h-[6.4rem] ${
        isLongPhrase
          ? "text-[1.5rem] sm:text-[1.9rem] md:text-[2.15rem] lg:text-[2.38rem]"
          : "text-[2.15rem] sm:text-[2.75rem] md:text-[3.1rem] lg:text-[3.4rem]"
      }`}
    >
      {reducedMotion ? (
        renderLines(tagline)
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={tagline.key}
            initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
            animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            {renderLines(tagline)}
          </motion.span>
        </AnimatePresence>
      )}
    </h1>
  );
}

const ORBIT_CHIPS = [
  { label: "Websites", cube: "emerald" as const, pos: "top-6 -left-2 sm:left-0", delay: 0.1 },
  { label: "Automation", cube: "orange" as const, pos: "bottom-12 -left-2 sm:left-2", delay: 0.25 },
  { label: "AI Systems", cube: "obsidian" as const, pos: "bottom-6 right-0 sm:right-2", delay: 0.4 },
] as const;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const mascotParallaxY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const chipParallaxY = useTransform(scrollYProgress, [0, 1], [0, -72]);

  return (
    <section ref={sectionRef} id="hero" className="relative overflow-hidden pt-24 pb-14 md:pt-28 md:pb-20">
      {/* Subtle architectural dot canvas behind the hero stage */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.45]"
        style={{
          backgroundImage: "radial-gradient(var(--grid-line) 1.25px, transparent 1.25px)",
          backgroundSize: "28px 28px",
          WebkitMaskImage: "radial-gradient(ellipse 75% 75% at 50% 42%, #000 35%, transparent 90%)",
          maskImage: "radial-gradient(ellipse 75% 75% at 50% 42%, #000 35%, transparent 90%)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 lg:grid-cols-12 lg:gap-8 md:px-8">
        {/* Left: Official Animated JTA Logo at Entry + Locked-height Rotating Tagline + CTAs */}
        <div className="flex flex-col items-start gap-4 md:gap-5 lg:col-span-6">
          <motion.div
            custom={0}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={reveal}
            className="flex items-center gap-5"
          >
            <AnimatedLogoMark className="w-[8.75rem] sm:w-[10.25rem] md:w-[11rem]" />
            <div className="hidden flex-col gap-1.5 border-l border-emerald/20 pl-5 sm:flex">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald">
                <span className="h-1.5 w-1.5 rounded-full bg-orange animate-pulse" />
                AI / Automation / Software
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/45">
                Tap mark to pulse signals
              </span>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={reveal}
            className="w-full"
          >
            <HeroTagline active={mounted} />
          </motion.div>

          <motion.p
            custom={2}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={reveal}
            className="max-w-lg text-sm font-light leading-relaxed text-ink/68 md:text-base"
          >
            From fast, polished websites to custom AI systems and business automation, JTA Software turns
            ideas and manual processes into technology that works.
          </motion.p>

          <motion.div custom={3} initial="hidden" animate={mounted ? "visible" : "hidden"} variants={reveal}>
            <RotatingLine />
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate={mounted ? "visible" : "hidden"}
            variants={reveal}
            className="mt-1 flex flex-col items-start gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
            <MagneticButton href="#services" variant="ghost" cursorLabel="VIEW">
              Explore What We Can Build
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right: Animated 3D Matte-Ivory Studio Companion + Orbiting Kinetic Cubes */}
        <motion.div
          style={{ y: mascotParallaxY }}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto flex w-full max-w-[500px] items-center justify-center lg:col-span-6 lg:max-w-[540px]"
        >
          <MascotStage pose="hero" priority bubble="Tap me · Building live" className="w-full" />

          {ORBIT_CHIPS.map((chip, idx) => (
            <motion.div
              key={chip.label}
              style={{ y: chipParallaxY }}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, idx % 2 === 0 ? -7 : 7, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.55 + chip.delay },
                scale: { duration: 0.5, delay: 0.55 + chip.delay },
                y: { duration: 3.8 + idx * 0.6, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`pointer-events-none absolute z-20 hidden items-center gap-2 rounded-full border border-emerald/25 bg-surface/90 px-3 py-1.5 shadow-[0_10px_24px_rgba(21,24,32,0.08)] backdrop-blur-sm sm:flex ${chip.pos}`}
            >
              <KineticCube variant={chip.cube} size={18} />
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink/80">
                {chip.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Playful scroll story invitation */}
      <motion.a
        href="#spectrum"
        data-cursor="SCROLL"
        initial={{ opacity: 0 }}
        animate={mounted ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="mx-auto mt-10 flex w-fit items-center gap-2.5 rounded-full border border-emerald/20 px-4 py-1.5 text-ink/55 transition-colors hover:border-emerald/45 hover:text-ink focus-ring"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
          Scroll to watch the pieces combine
        </span>
        <motion.span
          animate={{ y: [0, 3, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-orange"
          aria-hidden
        >
          ↓
        </motion.span>
      </motion.a>
    </section>
  );
}
