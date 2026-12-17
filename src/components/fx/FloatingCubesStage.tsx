"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import KineticCube from "./KineticCube";

/**
 * Consistent scroll-linked floating 3D ceramic cubes & live emerald/orange signal spine
 * that glides throughout every page on desktop (lg+), never overlapping content.
 */
export default function FloatingCubesStage() {
  const [reduced, setReduced] = useState(true);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, { stiffness: 75, damping: 22, mass: 0.45 });

  // Continuous live scroll bead sliding down the right emerald rail
  const railDotTop = useTransform(smooth, [0, 1], ["12%", "86%"]);
  const railFillScaleY = useTransform(smooth, [0, 1], [0.04, 1]);

  // Sculpted ceramic cubes gliding and counter-rotating with scroll
  const c1Y = useTransform(smooth, [0, 0.35, 0.7, 1], [115, 310, 185, 410]);
  const c1X = useTransform(smooth, [0, 0.4, 0.75, 1], [8, 28, 10, 20]);
  const c1R = useTransform(smooth, [0, 1], [-10, 28]);

  const c2Y = useTransform(smooth, [0, 0.35, 0.75, 1], [165, 85, 360, 230]);
  const c2X = useTransform(smooth, [0, 0.5, 1], [-8, -28, -10]);
  const c2R = useTransform(smooth, [0, 1], [12, -24]);

  const c3Y = useTransform(smooth, [0, 0.5, 1], [510, 280, 130]);
  const c3R = useTransform(smooth, [0, 1], [0, -32]);

  const c4Y = useTransform(smooth, [0, 0.45, 0.85, 1], [460, 250, 415, 290]);
  const c4Scale = useTransform(smooth, [0, 0.5, 0.9, 1], [0.85, 1.08, 0.95, 1.15]);

  if (reduced) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block">
      {/* Left ambient thread */}
      <div className="absolute top-24 bottom-24 left-5 w-px bg-gradient-to-b from-transparent via-emerald/15 to-transparent" />

      {/* Right continuous scroll-driven emerald signal rail + glowing orange outcome bead */}
      <div className="absolute top-24 bottom-24 right-5 w-px bg-emerald/12">
        <motion.div
          style={{ scaleY: railFillScaleY, transformOrigin: "top" }}
          className="h-full w-full bg-gradient-to-b from-emerald/75 to-orange/75"
        />
      </div>
      <motion.span
        style={{ top: railDotTop }}
        className="absolute right-[16.5px] h-2 w-2 rounded-full bg-orange shadow-[0_0_10px_rgba(244,122,42,0.8)]"
      />

      {/* Floating ceramic 3D cubes on outer edges (xl+ so they stay completely clear of 1280px container) */}
      <div className="hidden xl:block">
        <motion.div style={{ y: c1Y, x: c1X, rotate: c1R }} className="absolute left-3 top-0 opacity-85">
          <KineticCube variant="emerald" size={32} />
        </motion.div>

        <motion.div style={{ y: c3Y, rotate: c3R }} className="absolute left-6 top-0 opacity-70">
          <KineticCube variant="obsidian" size={22} />
        </motion.div>

        <motion.div style={{ y: c2Y, x: c2X, rotate: c2R }} className="absolute right-4 top-0 opacity-90">
          <KineticCube variant="ivory" size={30} />
        </motion.div>

        <motion.div style={{ y: c4Y, scale: c4Scale }} className="absolute right-6 top-0 opacity-90">
          <KineticCube variant="orange" size={22} />
        </motion.div>
      </div>
    </div>
  );
}
