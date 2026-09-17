"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BOOKING_URL, HERO_TAGLINES } from "@/lib/constants";
import OpeningSystem from "./OpeningSystem";
import MagneticButton from "./MagneticButton";
import RotatingLine from "./RotatingLine";

const contentVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

function HeroTagline({ active }: { active: boolean }) {
  const [index, setIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // One-time env detection on mount — SSR has no window to read this from.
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

  const renderLines = (item: (typeof HERO_TAGLINES)[number]) =>
    item.lines.map((line, lineIdx) => (
      <span key={lineIdx}>
        {line.map((part) => (
          <span key={part.text} className={part.accent ? "hero-accent" : undefined}>
            {part.text}
          </span>
        ))}
      </span>
    ));

  return (
    <h1 className="text-[1.65rem] sm:text-3xl md:text-4xl font-extrabold leading-[1.15] text-ink min-h-[4.6rem] sm:min-h-[5.2rem] md:min-h-[5.6rem] flex flex-col items-center justify-center">
      {reducedMotion ? (
        renderLines(tagline)
      ) : (
        <AnimatePresence mode="wait">
          <motion.span
            key={tagline.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {renderLines(tagline)}
          </motion.span>
        </AnimatePresence>
      )}
    </h1>
  );
}

function HeroWeb() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MIN_GUTTER = 40;
    const CLEAR_PAD = 28;

    type Node = { x: number; y: number; vx: number; vy: number; side: 0 | 1 };
    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let left = 0;
    let right = 0;
    const nodes: Node[] = [];

    const measureClear = () => {
      const el = parent.querySelector("[data-hero-clear]");
      if (!el || width <= 0) {
        left = 0;
        right = width;
        return;
      }
      const pr = parent.getBoundingClientRect();
      const cr = el.getBoundingClientRect();
      const scaleX = pr.width ? width / pr.width : 1;
      left = Math.max(0, Math.round((cr.left - pr.left) * scaleX - CLEAR_PAD));
      right = Math.min(width, Math.round((cr.right - pr.left) * scaleX + CLEAR_PAD));
    };

    const sideBounds = (side: 0 | 1) =>
      side === 0
        ? { x0: 4, x1: Math.max(5, left - 4) }
        : { x0: Math.min(width - 5, right + 4), x1: width - 4 };

    const spawn = () => {
      nodes.length = 0;
      const sides: Array<0 | 1> = [];
      if (left >= MIN_GUTTER) sides.push(0);
      if (width - right >= MIN_GUTTER) sides.push(1);
      if (!sides.length || height < 8) return;

      const gutter = (left >= MIN_GUTTER ? left : 0) + (width - right >= MIN_GUTTER ? width - right : 0);
      const count = Math.max(12, Math.round(gutter / 28));
      for (let i = 0; i < count; i++) {
        const side = sides[i % sides.length];
        const b = sideBounds(side);
        const speed = 0.28 + Math.random() * 0.34;
        const ang = Math.random() * Math.PI * 2;
        nodes.push({
          x: b.x0 + Math.random() * Math.max(1, b.x1 - b.x0),
          y: 8 + Math.random() * Math.max(1, height - 16),
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed,
          side,
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      measureClear();
      spawn();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (!nodes.length) return;

      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      const nodeAlpha = dark ? 0.92 : 0.78;
      const lineAlpha = dark ? 0.78 : 0.62;
      const linkDist = 120;

      ctx.save();
      ctx.beginPath();
      if (left > 4) ctx.rect(0, 0, left, height);
      if (width - right > 4) ctx.rect(right, 0, width - right, height);
      ctx.clip();

      ctx.lineWidth = 1.45;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[i].side !== nodes[j].side) continue;
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d >= linkDist) continue;
          ctx.strokeStyle = `rgba(0, 143, 120, ${(1 - d / linkDist) * lineAlpha})`;
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = `rgba(0, 143, 120, ${nodeAlpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 2.15, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const tick = () => {
      if (parent.clientWidth !== width || parent.clientHeight !== height) {
        resize();
      } else {
        const prevLeft = left;
        const prevRight = right;
        measureClear();
        if (left !== prevLeft || right !== prevRight) spawn();
      }

      if (!reducedMotion) {
        for (const n of nodes) {
          const b = sideBounds(n.side);
          n.x += n.vx;
          n.y += n.vy;
          if (n.x <= b.x0 || n.x >= b.x1) n.vx *= -1;
          if (n.y <= 4 || n.y >= height - 4) n.vy *= -1;
          n.x = Math.min(b.x1, Math.max(b.x0, n.x));
          n.y = Math.min(height - 4, Math.max(4, n.y));
        }
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    const clearEl = parent.querySelector("[data-hero-clear]");
    if (clearEl) ro.observe(clearEl);
    window.addEventListener("resize", resize);
    resize();
    tick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-0 h-full w-full" aria-hidden="true" />;
}

export default function Hero() {
  const [settled, setSettled] = useState(false);

  return (
    <section id="hero" className="relative isolate pt-24 pb-8 md:pt-28 md:pb-10 overflow-hidden">
      <HeroWeb />
      <div className="relative z-10 mx-auto max-w-7xl px-5 md:px-8">
        <div data-hero-clear className="mx-auto w-full max-w-3xl">
        <OpeningSystem onSettled={() => setSettled(true)} />

        <div className="mt-4 md:mt-5 flex flex-col items-center text-center gap-3 md:gap-4">
          <motion.span
            custom={0}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="mono-label text-emerald"
          >
            AI / AUTOMATION / SOFTWARE
          </motion.span>

          <motion.div custom={1} initial="hidden" animate={settled ? "visible" : "hidden"} variants={contentVariants} className="w-full">
            <HeroTagline active={settled} />
          </motion.div>

          <motion.p
            custom={2}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="text-sm md:text-base font-light text-ink/65 max-w-xl leading-relaxed"
          >
            From fast, polished websites to custom AI systems and business automation, JTA Software turns
            ideas and manual processes into technology that works.
          </motion.p>

          <motion.div custom={3} initial="hidden" animate={settled ? "visible" : "hidden"} variants={contentVariants}>
            <RotatingLine />
          </motion.div>

          <motion.div
            custom={4}
            initial="hidden"
            animate={settled ? "visible" : "hidden"}
            variants={contentVariants}
            className="flex flex-col sm:flex-row items-center gap-3 mt-1"
          >
            <MagneticButton href={BOOKING_URL} variant="primary" cursorLabel="BOOK">
              Book a Consultation
            </MagneticButton>
            <MagneticButton href="#services" variant="ghost" cursorLabel="VIEW">
              Explore What We Can Build
            </MagneticButton>
          </motion.div>
        </div>
        </div>
      </div>
    </section>
  );
}
