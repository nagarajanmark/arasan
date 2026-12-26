"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Mountain,
  Compass,
  ArrowRight,
  Navigation,
} from "lucide-react";
import { DESTINATIONS, HOTEL_INFO } from "@/data/hotelData";

const SOFT = [0.22, 1, 0.36, 1] as const;

const DEST_THEMES: Record<
  string,
  { bg: string; tint: string; accent: string; ink: string; word: string }
> = {
  "kodanad-viewpoint": {
    bg: "#E8EFF5",
    tint: "#CFDCE8",
    accent: "#2C4F6E",
    ink: "#162636",
    word: "Kodanad",
  },
  "catherine-falls": {
    bg: "#E6F0EF",
    tint: "#C9DFDC",
    accent: "#1E6662",
    ink: "#122B2A",
    word: "Catherine",
  },
  "longwood-shola": {
    bg: "#EAEFE8",
    tint: "#CEDAC9",
    accent: "#3E5C3A",
    ink: "#1B2919",
    word: "Longwood",
  },
  "elk-falls": {
    bg: "#e8ece8",
    tint: "#c5dbc9",
    accent: "#8A562E",
    ink: "#2E1C0E",
    word: "Elk Falls",
  },
  "rangasamy-pillar": {
    bg: "#ECEAF3",
    tint: "#D4CFE5",
    accent: "#4C4076",
    ink: "#221C38",
    word: "Rangasamy",
  },
  "john-sullivan-memorial": {
    bg: "#e7ebe8",
    tint: "#c2ccc4",
    accent: "#7C5A34",
    ink: "#261B10",
    word: "Sullivan",
  },
};

export default function NearbyShowcase() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const total = DESTINATIONS.length;
  const dest = DESTINATIONS[active];
  const theme = DEST_THEMES[dest.id] ?? DEST_THEMES["kodanad-viewpoint"];

  const go = useCallback(
    (next: number) => setActive(((next % total) + total) % total),
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(active + 1);
      if (e.key === "ArrowLeft") go(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, go]);

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth <= 900) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setTilt({ rx: -ny * 5, ry: nx * 7 });
  };

  return (
    <div className="min-h-screen text-[#10291a]">
      {/* 01 / Interactive Color-Shifting Stage (Gallery Sample Style) */}
      <section
        className="relative min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-32 pb-10 sm:pb-12 px-6 sm:px-10 lg:px-16 overflow-hidden transition-colors duration-700"
        style={{
          background: `radial-gradient(60% 45% at 50% 42%, #FFFFFF 0%, ${theme.bg} 55%, ${theme.tint} 100%)`,
          color: theme.ink,
        }}
        onPointerMove={handleMove}
        onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      >
        {/* Top Row */}
        <div className="max-w-[1400px] w-full mx-auto flex items-end justify-between gap-6 relative z-10">
          <div>
            <span
              className="block text-[11px] font-semibold tracking-[0.22em] uppercase mb-2"
              style={{ color: theme.accent }}
            >
              <b>01</b> / Explore Kotagiri
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-light tracking-[-0.02em]">
              Nearby <span className="italic">Places</span>
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-xs tracking-[0.16em] uppercase font-semibold opacity-75">
            <span>0{active + 1}</span>
            <span className="w-10 h-px bg-current opacity-40" />
            <span>0{total}</span>
          </div>
        </div>

        {/* Center Interactive Stage */}
        <div className="relative max-w-[1400px] w-full mx-auto my-8 sm:my-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Giant Background Word */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-serif font-light text-[clamp(4.5rem,17vw,15rem)] leading-none tracking-[-0.04em] whitespace-nowrap opacity-[0.12] z-0"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={dest.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.5, ease: SOFT }}
                className="inline-block"
              >
                {theme.word}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Left: Floating 3D-Tilt Image */}
          <div className="lg:col-span-7 relative z-10" style={{ perspective: "1400px" }}>
            <div
              className="relative aspect-[16/10] w-full rounded-[24px] overflow-hidden border-4 border-white/90 shadow-[0_30px_70px_-24px_rgba(20,25,30,0.32)] transition-transform duration-200 ease-out"
              style={{
                transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
              }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={dest.id}
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.06 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.55, ease: SOFT }}
                />
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Editorial Details */}
          <div className="lg:col-span-5 relative z-10 space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={dest.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: SOFT }}
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em]">
                  <span
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85"
                    style={{ color: theme.accent }}
                  >
                    <MapPin size={13} />
                    {dest.distance}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/65 opacity-85">
                    <Mountain size={13} />
                    {dest.altitude}
                  </span>
                </div>

                <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-[-0.02em] leading-[1.05]">
                  {dest.name}
                </h2>

                <p className="text-sm sm:text-base leading-relaxed opacity-80 font-light max-w-md">
                  {dest.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {dest.highlights.map((h) => (
                    <span
                      key={h}
                      className="text-[11px] font-medium px-3 py-1 rounded-full border border-current/20 bg-white/40"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Selector Rail */}
        <div className="max-w-[1400px] w-full mx-auto relative z-10 flex items-center justify-between gap-4 pt-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => go(active - 1)}
              aria-label="Previous destination"
              className="w-10 h-10 rounded-full bg-white shadow-sm grid place-items-center hover:scale-105 transition-transform cursor-pointer"
              style={{ color: theme.ink }}
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {DESTINATIONS.map((d, i) => {
                const isOn = i === active;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={d.name}
                    className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 shrink-0 transition-all duration-300 cursor-pointer ${
                      isOn
                        ? "border-white scale-110 shadow-md -translate-y-1"
                        : "border-white/70 opacity-65 hover:opacity-100"
                    }`}
                  >
                    <img src={d.image} alt="" className="w-full h-full object-cover" />
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => go(active + 1)}
              aria-label="Next destination"
              className="w-10 h-10 rounded-full bg-white shadow-sm grid place-items-center hover:scale-105 transition-transform cursor-pointer"
              style={{ color: theme.ink }}
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <Link
            href="/booking"
            className="hidden sm:inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-white text-xs font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-90"
            style={{ backgroundColor: theme.ink }}
          >
            <span>Plan Your Stay</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* 02 / Editorial Hairline Distance Index */}
      <section className="bg-[#f6f7f4] py-24 sm:py-32 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
            <div className="lg:col-span-7">
              <span className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2c4434] mb-3">
                <b>02</b> / Distance Index
              </span>
              <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-[-0.02em]">
                Every landmark, a short drive from {HOTEL_INFO.name}.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-[#4a5a4f] font-light leading-relaxed max-w-md">
                Our front desk at Kamaraj Square is happy to help arrange scenic morning cabs and sunrise trail directions.
              </p>
            </div>
          </div>

          <div className="divide-y divide-[#10291a]/12 border-y border-[#10291a]/12">
            {DESTINATIONS.map((d, i) => (
              <button
                type="button"
                key={d.id}
                onClick={() => {
                  setActive(i);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full text-left py-6 sm:py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center group cursor-pointer"
              >
                <span className="md:col-span-1 text-xs font-semibold tracking-[0.18em] text-[#2c4434]">
                  0{i + 1}
                </span>
                <span className="md:col-span-4 font-serif text-2xl sm:text-3xl font-light group-hover:text-[#2c4434] transition-colors">
                  {d.name}
                </span>
                <span className="md:col-span-4 text-xs sm:text-sm text-[#4a5a4f] font-light flex items-center gap-2">
                  <Compass size={14} className="text-[#2c4434] shrink-0" />
                  {d.altitude}
                </span>
                <span className="md:col-span-3 md:text-right text-xs font-semibold uppercase tracking-[0.16em] text-[#10291a] flex items-center md:justify-end gap-2">
                  <Navigation size={13} className="text-[#2c4434]" />
                  {d.distance.replace(" from Arasan Residency", "")}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
