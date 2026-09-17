"use client";

import { useEffect, useId, useRef, useState } from "react";
import { JTA_LOCATIONS, MAP_VIEW, mapPoint } from "@/lib/constants";

type Location = (typeof JTA_LOCATIONS)[number];

function TooltipBody({ place }: { place: Location }) {
  return (
    <>
      <p className="text-sm font-bold text-obsidian">{place.city}</p>
      {place.hq ? (
        <p className="mono-label text-[10px] text-emerald mt-1">{place.note}</p>
      ) : (
        <p className="mono-label text-[10px] text-obsidian/45 mt-1">{place.country}</p>
      )}
      {"addressLines" in place && place.addressLines ? (
        <p className="mt-2 text-xs font-light text-obsidian/65 leading-relaxed">
          {place.addressLines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
      ) : null}
    </>
  );
}

function tooltipClass(align: Location["tooltipAlign"]) {
  const base =
    "pointer-events-none absolute z-20 w-[15.5rem] rounded-lg border border-emerald/25 bg-white px-3.5 py-3 shadow-[0_10px_28px_rgba(21,24,32,0.08)]";
  if (align === "left") return `${base} right-[calc(100%+12px)] top-1/2 -translate-y-1/2`;
  if (align === "right") return `${base} left-[calc(100%+12px)] top-1/2 -translate-y-1/2`;
  return `${base} left-1/2 top-[calc(100%+12px)] -translate-x-1/2`;
}

export default function LocationsMap() {
  const uid = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const openPlace = JTA_LOCATIONS.find((place) => place.key === openKey) ?? null;

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const widthQuery = window.matchMedia("(max-width: 767px)");
    // One-time env detection on mount — SSR has no window to read this from.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setReducedMotion(motionQuery.matches);
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsMobile(widthQuery.matches);

    const onMotion = () => setReducedMotion(motionQuery.matches);
    const onWidth = () => setIsMobile(widthQuery.matches);
    motionQuery.addEventListener("change", onMotion);
    widthQuery.addEventListener("change", onWidth);
    return () => {
      motionQuery.removeEventListener("change", onMotion);
      widthQuery.removeEventListener("change", onWidth);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenKey(null);
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenKey(null);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, []);

  const points = JTA_LOCATIONS.map((place) => ({ place, ...mapPoint(place.lon, place.lat) }));
  const london = points.find((p) => p.place.key === "london")!;
  const stuttgart = points.find((p) => p.place.key === "stuttgart")!;
  const mumbai = points.find((p) => p.place.key === "mumbai")!;
  const arc = `M ${london.x.toFixed(1)} ${london.y.toFixed(1)} Q ${((london.x + mumbai.x) / 2).toFixed(1)} ${(Math.min(london.y, mumbai.y) - 48).toFixed(1)} ${mumbai.x.toFixed(1)} ${mumbai.y.toFixed(1)}`;
  const shortArc = `M ${london.x.toFixed(1)} ${london.y.toFixed(1)} Q ${((london.x + stuttgart.x) / 2).toFixed(1)} ${(london.y + stuttgart.y) / 2 - 14} ${stuttgart.x.toFixed(1)} ${stuttgart.y.toFixed(1)}`;

  const showOnMapTooltip = !isMobile && openPlace;

  return (
    <div ref={rootRef} className="flex flex-col gap-5">
      <div className="relative w-full bg-white">
        <svg
          viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="World map showing JTA Software locations in Mumbai, London and Stuttgart"
        >
          <image href="/world-outline.svg" width={MAP_VIEW.width} height={MAP_VIEW.height} />
          <path d={shortArc} stroke="#008F78" strokeWidth="1.1" fill="none" opacity="0.22" />
          <path
            d={arc}
            stroke="#008F78"
            strokeWidth="1.05"
            fill="none"
            opacity="0.16"
            strokeDasharray="3 7"
          />
        </svg>

        {points.map(({ place, x, y }) => {
          const tooltipId = `${uid}-${place.key}`;
          const isOpen = openKey === place.key;
          return (
            <div
              key={place.key}
              className="absolute"
              style={{
                left: `${(x / MAP_VIEW.width) * 100}%`,
                top: `${(y / MAP_VIEW.height) * 100}%`,
                transform: "translate(-50%, -50%)",
              }}
            >
              <span className="pointer-events-none absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_10px_rgba(244,122,42,0.55)]" />
              {!reducedMotion ? (
                <span
                  className="map-marker-pulse pointer-events-none absolute left-1/2 top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange"
                  style={{ animationDelay: place.pulseDelay }}
                />
              ) : null}
              <button
                type="button"
                aria-label={place.ariaLabel}
                aria-expanded={isOpen}
                aria-controls={tooltipId}
                data-cursor="VIEW"
                className="absolute top-1/2 z-10 h-11 w-11 min-h-11 min-w-11 rounded-full focus-ring md:h-12 md:w-12 md:min-h-12 md:min-w-12"
                style={{
                  left: "50%",
                  transform: `translate(calc(-50% + ${place.hitNudgeX}px), -50%)`,
                }}
                onMouseEnter={() => {
                  if (!isMobile) setOpenKey(place.key);
                }}
                onMouseLeave={() => {
                  if (!isMobile) setOpenKey(null);
                }}
                onFocus={() => setOpenKey(place.key)}
                onClick={() => {
                  if (isMobile) setOpenKey((current) => (current === place.key ? null : place.key));
                }}
              />
              {showOnMapTooltip && isOpen ? (
                <div id={tooltipId} role="tooltip" className={tooltipClass(place.tooltipAlign)}>
                  <TooltipBody place={place} />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {isMobile ? (
        <div
          id={openPlace ? `${uid}-${openPlace.key}` : undefined}
          role={openPlace ? "tooltip" : undefined}
          className="rounded-lg border border-emerald/20 bg-white px-4 py-3 min-h-[5.5rem]"
        >
          {openPlace ? (
            <TooltipBody place={openPlace} />
          ) : (
            <p className="text-sm font-light text-obsidian/50">Tap a marker to see the city.</p>
          )}
        </div>
      ) : null}
    </div>
  );
}
