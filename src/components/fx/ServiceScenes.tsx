"use client";

import { motion } from "framer-motion";
import KineticCube from "./KineticCube";

const SPRING = { type: "spring" as const, stiffness: 220, damping: 20 };

/** 01 / Websites & Brand Launches — modular layout blocks snap into a live site & pop an orange launch spark */
function WebsitesScene() {
  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald/20 bg-surface-raised/65 p-6">
      <div className="relative w-full max-w-[360px]">
        {/* Browser top strip */}
        <motion.div
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-3 flex items-center justify-between rounded-xl border border-emerald/20 bg-surface px-4 py-2.5 shadow-sm"
        >
          <span className="flex gap-1.5">
            <i className="h-2.5 w-2.5 rounded-full bg-orange" />
            <i className="h-2.5 w-2.5 rounded-full bg-emerald" />
            <i className="h-2.5 w-2.5 rounded-full bg-ink/20" />
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-emerald">brand.launch</span>
          <motion.span
            animate={{ scale: [1, 1.14, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-full bg-orange px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-obsidian"
          >
            Live
          </motion.span>
        </motion.div>

        {/* Assembling modular grid */}
        <div className="grid grid-cols-12 gap-3">
          <motion.div
            initial={{ opacity: 0, x: -24, rotate: -3 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ ...SPRING, delay: 0.08 }}
            className="col-span-7 flex flex-col justify-between rounded-xl border border-emerald/20 bg-surface p-4 shadow-sm"
          >
            <div className="space-y-2">
              <div className="h-2.5 w-16 rounded-full bg-emerald/45" />
              <div className="h-4 w-full rounded-md bg-ink/85" />
              <div className="h-4 w-3/4 rounded-md bg-emerald" />
            </div>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-6 w-20 rounded-full bg-orange" />
              <span className="h-6 w-14 rounded-full border border-emerald/35" />
            </div>
          </motion.div>

          <div className="col-span-5 flex flex-col gap-3">
            <motion.div
              initial={{ opacity: 0, y: -20, rotate: 4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ ...SPRING, delay: 0.18 }}
              className="flex flex-1 items-center justify-center rounded-xl border border-emerald/25 bg-emerald/10 p-3"
            >
              <motion.div
                animate={{ y: [0, -5, 0], rotate: [0, 4, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <KineticCube variant="emerald" size={44} />
              </motion.div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...SPRING, delay: 0.28 }}
              className="flex items-center justify-between rounded-xl border border-emerald/20 bg-surface px-3 py-2.5"
            >
              <span className="h-2 w-12 rounded-full bg-ink/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-orange" />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 02 / Custom Web Applications — modular blocks snap into a connected app with animated emerald signal routing */
function WebAppsScene() {
  const tiles = [
    { label: "Auth", accent: "emerald", x: -16, y: -12 },
    { label: "Portal", accent: "orange", x: 16, y: -12 },
    { label: "Data", accent: "ivory", x: -16, y: 12 },
    { label: "APIs", accent: "emerald", x: 16, y: 12 },
  ] as const;

  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald/20 bg-surface-raised/65 p-6">
      {/* Connecting animated signal cross */}
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 400 280" fill="none" aria-hidden>
        <path d="M125 96 H275 M125 184 H275 M125 96 V184 M275 96 V184" stroke="#008F78" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="4 4" />
        <motion.circle
          r="5"
          fill="#F47A2A"
          animate={{ cx: [125, 275, 275, 125, 125], cy: [96, 96, 184, 184, 96] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        />
        <motion.circle
          r="4"
          fill="#008F78"
          animate={{ cx: [275, 125, 125, 275, 275], cy: [184, 184, 96, 96, 184] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "linear" }}
        />
      </svg>

      <div className="relative z-10 grid w-full max-w-[300px] grid-cols-2 gap-4">
        {tiles.map((tile, idx) => (
          <motion.div
            key={tile.label}
            initial={{ opacity: 0, x: tile.x, y: tile.y, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            transition={{ ...SPRING, delay: idx * 0.08 }}
            whileHover={{ y: -4, scale: 1.03 }}
            className="flex items-center gap-3 rounded-xl border border-emerald/25 bg-surface px-4 py-3.5 shadow-sm"
          >
            <KineticCube
              variant={tile.accent === "orange" ? "orange" : tile.accent === "ivory" ? "obsidian" : "emerald"}
              size={30}
            />
            <div className="min-w-0">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-emerald">0{idx + 1}</p>
              <p className="text-xs font-bold text-ink">{tile.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/** 03 / Business Process Automation — messy cubes slide through the JTA emerald core & emerge cleanly ordered */
function AutomationScene() {
  return (
    <div className="relative flex h-[280px] w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-emerald/20 bg-surface-raised/65 p-6">
      <div className="relative flex w-full max-w-[390px] items-center justify-between gap-2">
        {/* Left: scattered manual blocks sliding in */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          {[
            { delay: 0, y: -24, r: -18, v: "ivory" as const },
            { delay: 0.85, y: 4, r: 14, v: "obsidian" as const },
            { delay: 1.7, y: 26, r: -12, v: "ivory" as const },
          ].map((b, i) => (
            <motion.div
              key={i}
              className="absolute"
              animate={{
                x: [-24, 62],
                y: [b.y, 0],
                rotate: [b.r, 0],
                opacity: [0, 1, 1, 0],
                scale: [0.85, 1, 0.7],
              }}
              transition={{ duration: 2.55, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
            >
              <KineticCube variant={b.v} size={28} />
            </motion.div>
          ))}
        </div>

        {/* Center: Pulsing JTA Emerald Core */}
        <div className="relative z-10 flex flex-col items-center gap-2">
          <motion.div
            animate={{ scale: [1, 1.07, 1], rotate: [0, 90, 180, 270, 360] }}
            transition={{
              scale: { duration: 1.6, repeat: Infinity, ease: "easeInOut" },
              rotate: { duration: 14, repeat: Infinity, ease: "linear" },
            }}
            className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-emerald bg-surface shadow-[0_12px_30px_rgba(0,143,120,0.22)]"
          >
            <div className="h-6 w-6 rounded-lg bg-emerald" />
          </motion.div>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-emerald">JTA Core</span>
        </div>

        {/* Right: neatly aligned emerald -> orange outcomes emerging */}
        <div className="relative flex h-28 w-28 items-center justify-center">
          {[0, 0.85, 1.7].map((delay, i) => (
            <motion.div
              key={i}
              className="absolute"
              animate={{
                x: [-56, 26],
                y: [0, (i - 1) * 24],
                opacity: [0, 1, 1, 0],
                scale: [0.7, 1, 0.95],
              }}
              transition={{ duration: 2.55, delay: delay + 0.35, repeat: Infinity, ease: "easeInOut" }}
            >
              <KineticCube variant={i === 1 ? "orange" : "emerald"} size={28} />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center gap-6 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
        <span>Manual inputs</span>
        <span className="text-emerald">→</span>
        <span className="text-orange">Automated output</span>
      </div>
    </div>
  );
}

/** 04 / AI & Data Solutions — sculptural glowing neuron constellation firing pulses into an orange insight cube */
function AiNeuronsScene() {
  const inputs = [
    { x: 58, y: 62 },
    { x: 58, y: 140 },
    { x: 58, y: 218 },
  ];
  const hidden = [
    { x: 185, y: 88 },
    { x: 185, y: 192 },
  ];
  const output = { x: 320, y: 140 };

  const links: { x1: number; y1: number; x2: number; y2: number; delay: number }[] = [];
  inputs.forEach((a, i) =>
    hidden.forEach((b, j) => links.push({ x1: a.x, y1: a.y, x2: b.x, y2: b.y, delay: (i + j) * 0.35 }))
  );
  hidden.forEach((b, j) => links.push({ x1: b.x, y1: b.y, x2: output.x, y2: output.y, delay: 0.9 + j * 0.45 }));

  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald/20 bg-surface-raised/65 p-4">
      <svg viewBox="0 0 380 280" className="h-full w-full max-w-[380px]" fill="none" aria-hidden>
        {links.map((l, idx) => (
          <g key={idx}>
            <line x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke="#008F78" strokeOpacity="0.28" strokeWidth="1.6" />
            <motion.circle
              r="3.8"
              fill={l.x2 === output.x ? "#F47A2A" : "#008F78"}
              animate={{
                cx: [l.x1, l.x2],
                cy: [l.y1, l.y2],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 1.8, delay: l.delay, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" }}
            />
          </g>
        ))}

        {/* Input neurons */}
        {inputs.map((n, i) => (
          <motion.g
            key={i}
            animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
            transition={{ duration: 3.4 + i * 0.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <circle cx={n.x} cy={n.y} r="13" className="fill-surface stroke-emerald/50" strokeWidth="2" />
            <circle cx={n.x} cy={n.y} r="5" fill="#008F78" />
          </motion.g>
        ))}

        {/* Hidden layer sculptural emerald neurons */}
        {hidden.map((n, i) => (
          <motion.g
            key={i}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: `${n.x}px ${n.y}px` }}
          >
            <circle cx={n.x} cy={n.y} r="19" fill="#008F78" fillOpacity="0.14" />
            <circle cx={n.x} cy={n.y} r="12" fill="#008F78" />
            <circle cx={n.x - 3} cy={n.y - 3} r="3" fill="#F4F0E7" fillOpacity="0.65" />
          </motion.g>
        ))}

        {/* Output glowing orange insight node */}
        <motion.g
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: `${output.x}px ${output.y}px` }}
        >
          <circle cx={output.x} cy={output.y} r="30" fill="#F47A2A" fillOpacity="0.16" />
          <circle cx={output.x} cy={output.y} r="16" fill="#F47A2A" />
          <circle cx={output.x - 4} cy={output.y - 4} r="4" fill="#FFF7EE" fillOpacity="0.7" />
        </motion.g>
      </svg>
    </div>
  );
}

/** 05 / Cloud, Integration & Support — three levitating isometric layers syncing glowing packets */
function CloudLayersScene() {
  const layers = [
    { label: "Applications", y: -38, color: "#F47A2A", bg: "border-orange/40 bg-surface" },
    { label: "APIs & Integrations", y: 0, color: "#008F78", bg: "border-emerald/40 bg-surface" },
    { label: "Cloud & Data", y: 38, color: "#151820", bg: "border-emerald/25 bg-emerald/10" },
  ];

  return (
    <div className="relative flex h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald/20 bg-surface-raised/65 p-6">
      {/* Vertical sync rail */}
      <div className="pointer-events-none absolute inset-y-12 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-orange/40 via-emerald/50 to-emerald/20" />
      <motion.span
        aria-hidden
        animate={{ y: [-58, 58, -58] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 z-20 h-3 w-3 -translate-x-1/2 rounded-full bg-orange shadow-[0_0_12px_rgba(244,122,42,0.8)]"
      />

      <div className="relative z-10 flex w-full max-w-[270px] flex-col gap-3.5">
        {layers.map((layer, i) => (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: [0, -5, 0] }}
            transition={{
              opacity: { duration: 0.4, delay: i * 0.1 },
              y: { duration: 3.2, delay: i * 0.45, repeat: Infinity, ease: "easeInOut" },
            }}
            className={`flex items-center justify-between rounded-xl border px-4 py-3 shadow-sm ${layer.bg}`}
          >
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: layer.color }} />
              <span className="text-xs font-bold text-ink">{layer.label}</span>
            </div>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-emerald">Synced</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ServiceScene({ serviceKey }: { serviceKey: string }) {
  switch (serviceKey) {
    case "websites":
      return <WebsitesScene />;
    case "web-apps":
      return <WebAppsScene />;
    case "automation":
      return <AutomationScene />;
    case "ai-data":
      return <AiNeuronsScene />;
    case "cloud":
    default:
      return <CloudLayersScene />;
  }
}
