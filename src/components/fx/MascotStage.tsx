"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Image from "next/image";

type MascotPose = "hero" | "assemble" | "orb";

const ASSETS: Record<MascotPose, { light: string; dark: string; alt: string; ratio: string }> = {
  hero: {
    light: "/art/mascot-hero-light.jpg",
    dark: "/art/mascot-hero-dark.jpg",
    alt: "JTA Software companion working with floating glass windows and blocks",
    ratio: "aspect-square",
  },
  assemble: {
    light: "/art/mascot-assemble-light.jpg",
    dark: "/art/mascot-assemble-dark.jpg",
    alt: "JTA Software companion stacking modular emerald, ivory, obsidian and orange blocks",
    ratio: "aspect-[4/3]",
  },
  orb: {
    light: "/art/mascot-orb-light.jpg",
    dark: "/art/mascot-orb-dark.jpg",
    alt: "JTA Software companion holding a glowing orange outcome orb",
    ratio: "aspect-square",
  },
};

type Props = {
  pose: MascotPose;
  /** Set true on surface-inverse sections (like FinalConsultation) so dark/light swaps oppositely */
  inverse?: boolean;
  className?: string;
  priority?: boolean;
  /** Optional subtle floating status chip near the companion */
  bubble?: string;
};

/**
 * Pure 3D JTA companion stage — keeps the studio 3D renders untouched (no SVG eye overlays)
 * while bringing the character to life with organic breathing/sway, global cursor-leaning 3D motion,
 * orbiting energy sparks, and a playful hop + ripple when tapped.
 */
export default function MascotStage({
  pose,
  inverse = false,
  className = "",
  priority = false,
  bubble,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);
  const [hopCount, setHopCount] = useState(0);
  const [isDarkDoc, setIsDarkDoc] = useState(false);

  // Global gentle 3D lean toward the pointer so the companion feels physically alive across the screen
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 90, damping: 18, mass: 0.7 });
  const sy = useSpring(my, { stiffness: 90, damping: 18, mass: 0.7 });
  const rotateY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotateX = useTransform(sy, [-1, 1], [7, -7]);
  const shiftX = useTransform(sx, [-1, 1], [-10, 10]);
  const shiftY = useTransform(sy, [-1, 1], [-7, 7]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const read = () => setIsDarkDoc(document.documentElement.getAttribute("data-theme") === "dark");
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => mo.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) return;
    const onPointer = (e: PointerEvent) => {
      const el = wrapRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.bottom < -220 || rect.top > window.innerHeight + 220) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)));
      const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)));
      mx.set(nx);
      my.set(ny);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => window.removeEventListener("pointermove", onPointer);
  }, [reduced, mx, my]);

  const asset = ASSETS[pose];
  const showDarkRender = inverse ? !isDarkDoc : isDarkDoc;

  return (
    <div
      ref={wrapRef}
      onClick={() => setHopCount((c) => c + 1)}
      role="button"
      tabIndex={0}
      aria-label={`${asset.alt} — tap to bounce`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setHopCount((c) => c + 1);
        }
      }}
      data-cursor="PLAY"
      className={`group relative select-none outline-none focus-ring ${asset.ratio} ${className}`}
    >
      {/* Playful tap ripple */}
      <AnimatePresence>
        {hopCount > 0 && !reduced && (
          <motion.span
            key={hopCount}
            aria-hidden
            initial={{ scale: 0.45, opacity: 0.75 }}
            animate={{ scale: 1.28, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-[12%] z-20 rounded-full border-2 border-orange/65"
          />
        )}
      </AnimatePresence>

      {/* Breathing ambient glow behind the character */}
      <motion.div
        aria-hidden
        animate={reduced ? undefined : { scale: [0.96, 1.06, 0.96], opacity: [0.75, 1, 0.75] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute inset-[14%] rounded-full blur-3xl transition-colors duration-500"
        style={{
          background: showDarkRender
            ? "radial-gradient(circle, rgba(0,143,120,0.24) 0%, rgba(244,122,42,0.14) 48%, transparent 74%)"
            : "radial-gradient(circle, rgba(244,240,231,0.95) 0%, rgba(0,143,120,0.09) 55%, transparent 76%)",
        }}
      />

      {/* Living organic body motion: float + gentle sway + squash-and-stretch hop on click */}
      <motion.div
        style={reduced ? undefined : { rotateX, rotateY, x: shiftX, y: shiftY, transformPerspective: 900 }}
        className={`relative h-full w-full ${showDarkRender ? "mix-blend-lighten" : "mix-blend-multiply"}`}
      >
        <motion.div
          key={`hop-${hopCount}`}
          animate={
            reduced
              ? undefined
              : hopCount > 0
                ? {
                    y: [0, -18, 2, -6, 0],
                    rotate: [0, -4, 3, -1, 0],
                    scaleY: [1, 1.06, 0.94, 1.02, 1],
                    scaleX: [1, 0.96, 1.05, 0.99, 1],
                  }
                : {
                    y: [0, -9, 0],
                    rotate: [-1.4, 1.4, -1.4],
                    scale: [1, 1.018, 1],
                  }
          }
          transition={
            hopCount > 0
              ? { duration: 0.65, ease: [0.16, 1, 0.3, 1] }
              : {
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 5.6, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="relative h-full w-full"
        >
          {/* Light studio render */}
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
              showDarkRender ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 68% 70% at 50% 50%, #000 58%, transparent 90%)",
              maskImage: "radial-gradient(ellipse 68% 70% at 50% 50%, #000 58%, transparent 90%)",
            }}
          >
            <Image
              src={asset.light}
              alt={asset.alt}
              fill
              sizes="(max-width: 768px) 90vw, 480px"
              priority={priority}
              className="scale-[1.04] object-contain"
            />
          </div>

          {/* Dark obsidian studio render */}
          <div
            className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
              showDarkRender ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 68% 70% at 50% 50%, #000 56%, transparent 90%)",
              maskImage: "radial-gradient(ellipse 68% 70% at 50% 50%, #000 56%, transparent 90%)",
            }}
          >
            <Image
              src={asset.dark}
              alt=""
              aria-hidden
              fill
              sizes="(max-width: 768px) 90vw, 480px"
              priority={priority}
              className="scale-[1.03] object-contain"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Playful status pill */}
      {bubble && (
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 8, scale: 0.94 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`pointer-events-none absolute -top-5 right-2 z-20 flex items-center gap-2 rounded-full border px-3.5 py-1.5 shadow-sm backdrop-blur-sm ${
            showDarkRender
              ? "border-emerald/35 bg-obsidian-raised/90 text-ivory"
              : "border-emerald/25 bg-white/95 text-obsidian"
          }`}
        >
          <span className="h-2 w-2 rounded-full bg-orange animate-pulse" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em]">{bubble}</span>
        </motion.div>
      )}
    </div>
  );
}
