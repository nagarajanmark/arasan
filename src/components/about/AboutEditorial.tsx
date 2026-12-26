"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { HOTEL_INFO, ROOMS, GALLERY_ITEMS } from "@/data/hotelData";

const SOFT = [0.22, 1, 0.36, 1] as const;

const SECTION_LABELS = ["Arasan", "Concept", "Specs", "Reserve"] as const;

const SPECS = [
  { top: "1,793 m (5,882 ft)", bottom: "elevation" },
  { top: "12°C – 24°C", bottom: "year-round climate" },
  { top: "4 room tiers", bottom: "up to 8 guests" },
  { top: "24/7 hot water", bottom: "geyser in all rooms" },
  { top: "Free Wi-Fi", bottom: "& private parking" },
  { top: "12 PM / 11 AM", bottom: "check-in & out" },
];

const HERO_CARDS = [
  {
    src: GALLERY_ITEMS[0].image,
    alt: "Misty sunrise over Nilgiri ridges",
    className: "left-[54%] top-[6%] w-[18vw] max-w-[260px] aspect-[4/3] z-[1]",
    cordColor: "#c89b74",
    delay: 0.25,
  },
  {
    src: ROOMS[1].image,
    alt: "Deluxe Room at Arasan Residency",
    className: "left-[66%] top-[18%] w-[20vw] max-w-[290px] aspect-[4/3] z-[2]",
    cordColor: "#b8906e",
    delay: 0.4,
  },
  {
    src: ROOMS[2].image,
    alt: "Arasan Suite interior",
    className: "left-[76%] top-[34%] w-[19vw] max-w-[270px] aspect-[4/3] z-[1]",
    cordColor: "#7c6555",
    delay: 0.55,
  },
  {
    src: ROOMS[0].image,
    alt: "Premium Room comfort",
    className: "left-[50%] top-[44%] w-[23vw] max-w-[330px] aspect-[4/3] z-[3]",
    cordColor: "#a88870",
    delay: 0.7,
  },
];

function GiantWord({
  text,
  active,
  className = "",
}: {
  text: string;
  active: boolean;
  className?: string;
}) {
  const letters = Array.from(text);
  return (
    <div
      className={`pointer-events-none select-none font-sans font-extrabold tracking-[-0.05em] leading-[0.88] text-[#21170F] whitespace-nowrap ${className}`}
      aria-hidden="true"
    >
      <div className="inline-flex overflow-hidden py-[0.06em]">
        {letters.map((ch, i) => (
          <motion.span
            key={`${text}-${i}`}
            className="inline-block"
            initial={{ y: "108%" }}
            animate={{ y: active ? "0%" : "108%" }}
            transition={{
              duration: 0.75,
              delay: active ? 0.12 + i * 0.04 : 0,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {ch}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

function PriceCounter({ active }: { active: boolean }) {
  const [val, setVal] = useState(3500);

  useEffect(() => {
    if (!active) return;
    const from = 3500;
    const to = 2500;
    const dur = 850;
    const start = performance.now() + 250;
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - start) / dur));
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    setVal(from);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  return <span>₹{val.toLocaleString("en-IN")}</span>;
}

export default function AboutEditorial() {
  const [idx, setIdx] = useState(0);
  const lockRef = useRef(0);
  const touchYRef = useRef<number | null>(null);
  const total = 4;

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(total - 1, next));
      setIdx(clamped);
    },
    [total],
  );

  // One-gesture-per-section wheel stepping (desktop)
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 820) return;
      e.preventDefault();
      const now = performance.now();
      if (now - lockRef.current < 950) return;
      if (Math.abs(e.deltaY) < 12) return;
      lockRef.current = now;
      go(idx + (e.deltaY > 0 ? 1 : -1));
    };

    const onKey = (e: KeyboardEvent) => {
      if (window.innerWidth < 820) return;
      if (["ArrowDown", "PageDown", " "].includes(e.key)) {
        e.preventDefault();
        go(idx + 1);
      } else if (["ArrowUp", "PageUp"].includes(e.key)) {
        e.preventDefault();
        go(idx - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
    };
  }, [idx, go]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchYRef.current = e.touches[0]?.clientY ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (window.innerWidth < 820 || touchYRef.current === null) return;
    const dy = (e.changedTouches[0]?.clientY ?? 0) - touchYRef.current;
    touchYRef.current = null;
    if (Math.abs(dy) > 45) go(idx + (dy < 0 ? 1 : -1));
  };

  return (
    <div
      className="bg-[#F6F1EC] text-[#21170F] relative w-full overflow-hidden md:h-[100svh]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Right-edge Section Indicator Dots (Desktop) */}
      <div className="hidden md:flex fixed right-6 lg:right-8 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5">
        {SECTION_LABELS.map((label, i) => {
          const isOn = idx === i;
          return (
            <button
              key={label}
              type="button"
              onClick={() => go(i)}
              className="group flex items-center gap-2.5 cursor-pointer"
              aria-label={`Go to ${label} section`}
            >
              <span
                className={`text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-300 ${
                  isOn ? "opacity-100 text-[#21170F]" : "opacity-0 group-hover:opacity-65 text-[#21170F]"
                }`}
              >
                {label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isOn
                    ? "w-2.5 h-2.5 bg-[#21170F]"
                    : "w-1.5 h-1.5 bg-[#21170F]/30 group-hover:bg-[#21170F]/70"
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Sliding 4-Section Track (desktop snaps; mobile stacks naturally) */}
      <motion.div
        className="w-full md:will-change-transform"
        animate={{ y: `-${idx * 100}svh` }}
        transition={{ duration: 1.05, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* ─────────── SECTION 01: HERO ("arasan") ─────────── */}
        <section className="relative w-full min-h-[100svh] md:h-[100svh] overflow-hidden flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-6 sm:px-12 lg:px-16">
          {/* Hanging Framed Images on Vertical Cords (Desktop) */}
          <div className="hidden md:block absolute inset-0 pointer-events-none">
            {HERO_CARDS.map((card) => (
              <motion.div
                key={card.src}
                className={`absolute ${card.className}`}
                initial={{ y: "-120%" }}
                animate={{ y: idx === 0 ? "0%" : "-35%" }}
                transition={{
                  duration: idx === 0 ? 1.1 : 1.0,
                  delay: idx === 0 ? card.delay : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {/* Thin vertical suspension cord */}
                <span
                  className="absolute bottom-full left-1/2 -translate-x-1/2 w-[3px] h-[100vh]"
                  style={{ backgroundColor: card.cordColor }}
                />
                <div className="w-full h-full rounded-[14px] overflow-hidden shadow-[0_24px_50px_-18px_rgba(33,23,15,0.28)] border-[3px] border-[#F6F1EC] bg-[#E8DFD5]">
                  <img
                    src={card.src}
                    alt={card.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Left Hero Typography */}
          <div className="relative z-10 max-w-[1400px] w-full mx-auto my-auto flex flex-col items-start">
            <GiantWord
              text="arasan"
              active={idx === 0}
              className="text-[clamp(4.8rem,13.5vw,11.5rem)] -ml-1 mb-6 sm:mb-8"
            />

            {/* Mobile Featured Image */}
            <div className="md:hidden w-full aspect-[16/10] rounded-2xl overflow-hidden mb-6 shadow-md">
              <img
                src={ROOMS[0].image}
                alt="Arasan Residency Kotagiri"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-start gap-5 sm:gap-10 max-w-xl">
              <div className="font-bold text-2xl sm:text-3xl tracking-[-0.02em] shrink-0">
                1,793<sup className="text-[0.5em] font-semibold ml-0.5">m</sup>
              </div>
              <div className="space-y-6">
                <p className="text-sm sm:text-[16px] leading-[1.6] text-[#21170F]/82 font-normal max-w-[36ch]">
                  {HOTEL_INFO.name} is a serene boutique stay in Kotagiri, bringing quiet comfort, panoramic hill views, and genuine Nilgiri warmth at Kamaraj Square.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/rooms"
                    className="inline-flex items-center justify-between gap-6 border-[1.5px] border-[#21170F] px-5 py-3 text-sm font-bold tracking-[-0.01em] hover:bg-[#21170F] hover:text-[#F6F1EC] transition-colors duration-250"
                  >
                    <span>Explore Rooms</span>
                    <ArrowRight size={16} strokeWidth={1.8} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => go(1)}
                    className="hidden md:inline-block text-xs font-semibold uppercase tracking-[0.18em] text-[#21170F]/60 hover:text-[#21170F] cursor-pointer"
                  >
                    Scroll ↓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── SECTION 02: CONCEPT ("concept") ─────────── */}
        <section className="relative w-full min-h-[100svh] md:h-[100svh] overflow-hidden flex flex-col justify-between pt-28 sm:pt-32 pb-10 px-6 sm:px-12 lg:px-16">
          {/* Decorative Blurred Hanging Background Frames (Desktop) */}
          <div className="hidden lg:block absolute right-[-2%] top-0 w-[20vw] max-w-[270px] aspect-[4/3] pointer-events-none opacity-45 blur-[8px]">
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 w-[3px] h-[50vh] bg-[#c5b5a4]" />
            <img
              src={GALLERY_ITEMS[5].image}
              alt=""
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="relative z-10 max-w-[1400px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Hanging Center-Left Terrace Image */}
            <div className="lg:col-span-6 relative">
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: idx === 1 ? 1 : 0.75, y: idx === 1 ? 0 : -20 }}
                transition={{ duration: 0.9, ease: SOFT }}
                className="relative aspect-[16/11] w-full max-w-[540px] rounded-[18px] overflow-hidden shadow-[0_28px_60px_-22px_rgba(33,23,15,0.28)]"
              >
                <span className="hidden lg:block absolute bottom-full left-1/2 -translate-x-1/2 w-[3px] h-[60vh] bg-[#c58159]" />
                <img
                  src={GALLERY_ITEMS[2].image}
                  alt="Peaceful terrace view at Arasan Residency"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Right Story Copy */}
            <div className="lg:col-span-6 space-y-6 max-w-md text-sm sm:text-[17px] leading-[1.65] text-[#21170F]/85">
              <p>
                Kotagiri has always stood apart from other hill stations in the Western Ghats — defined by rolling tea carpets, crisp mountain air, and whispering shola forests.
              </p>
              <p>
                Arasan Residency was built around a simple idea: a calm mountain refuge near Kamaraj Square where families, couples, and trekking groups experience authentic Nilgiri warmth without pretence.
              </p>
            </div>
          </div>

          <div className="relative z-10 max-w-[1400px] w-full mx-auto pt-4">
            <GiantWord
              text="concept"
              active={idx === 1}
              className="text-[clamp(4.2rem,14vw,12rem)] -ml-1"
            />
          </div>
        </section>

        {/* ─────────── SECTION 03: SPECS ("details") ─────────── */}
        <section className="relative w-full min-h-[100svh] md:h-[100svh] overflow-hidden flex items-center pt-28 sm:pt-32 pb-12 px-6 sm:px-12 lg:px-16">
          <div className="relative z-10 max-w-[1400px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy + Specs Bullets */}
            <div className="lg:col-span-6 space-y-10 sm:space-y-14">
              <div className="space-y-7 max-w-md">
                <p className="text-base sm:text-[18px] leading-[1.6] text-[#21170F]/85">
                  Crafted for restful highland stays — with crisp heated bedding, 24/7 hot geyser water, peaceful gardens, reliable Wi-Fi, and secure private parking right on property grounds.
                </p>
                <Link
                  href="/gallery"
                  className="inline-flex items-center justify-between gap-6 border-[1.5px] border-[#21170F] px-5 py-3 text-sm font-bold tracking-[-0.01em] hover:bg-[#21170F] hover:text-[#F6F1EC] transition-colors duration-250"
                >
                  <span>View Gallery</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </Link>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:gap-12 pt-4">
                <span className="font-bold text-base sm:text-lg shrink-0">Specs</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-7">
                  {SPECS.map((s, si) => (
                    <motion.div
                      key={s.top}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: idx === 2 ? 1 : 0, y: idx === 2 ? 0 : 12 }}
                      transition={{ duration: 0.45, delay: idx === 2 ? 0.25 + si * 0.08 : 0 }}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#21170F] shrink-0 mt-1.5" />
                      <div>
                        <div className="font-medium text-[#21170F]">{s.top}</div>
                        <div className="text-[#21170F]/65">{s.bottom}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Tall Suspended Portrait Photo */}
            <div className="lg:col-span-6 flex lg:justify-end">
              <div className="relative w-full max-w-[420px] aspect-[3/4] rounded-[20px] overflow-hidden shadow-[0_30px_70px_-24px_rgba(33,23,15,0.28)]">
                <span className="hidden lg:block absolute bottom-full left-1/2 -translate-x-1/2 w-[3px] h-[50vh] bg-[#775540]" />
                <img
                  src={GALLERY_ITEMS[1].image}
                  alt="Arasan Suite living lounge"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ─────────── SECTION 04: RESERVE ("reserve") ─────────── */}
        <section className="relative w-full min-h-[100svh] md:h-[100svh] overflow-hidden flex flex-col justify-between pt-28 sm:pt-36 pb-10 px-6 sm:px-12 lg:px-16">
          <div className="relative z-10 max-w-[1400px] w-full mx-auto flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-8">
              <AnimatePresence mode="wait">
                <h2 className="font-semibold text-[clamp(2rem,3.6vw,3.2rem)] leading-[1.1] tracking-[-0.025em]">
                  Reserve now from{" "}
                  <PriceCounter active={idx === 3} />
                </h2>
              </AnimatePresence>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-between gap-6 border-[1.5px] border-[#21170F] px-6 py-3.5 text-sm font-bold tracking-[-0.01em] hover:bg-[#21170F] hover:text-[#F6F1EC] transition-colors duration-250"
                >
                  <span>Reserve Stay</span>
                  <ArrowRight size={16} strokeWidth={1.8} />
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-semibold uppercase tracking-[0.18em] text-[#21170F]/65 hover:text-[#21170F] px-3 py-2"
                >
                  Contact Desk
                </Link>
              </div>
            </div>

            {/* Minimalist Suspended Line-Art Peaks (echoing Ovra's line-art lamps) */}
            <div className="hidden lg:flex lg:col-span-5 items-start justify-end gap-6 h-full pointer-events-none">
              <svg
                viewBox="0 0 260 320"
                className="w-[240px] h-auto stroke-[#21170F] fill-none overflow-visible"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="128" y1="-220" x2="128" y2="90" />
                <line x1="132" y1="-220" x2="132" y2="90" />
                <path d="M122 90 h16 l2 12 h-20 Z" />
                <path d="M18 258 C18 172, 68 102, 130 102 C192 102, 242 172, 242 258" />
                <ellipse cx="130" cy="260" rx="112" ry="22" />
                <ellipse cx="130" cy="264" rx="102" ry="17" />
              </svg>
              <svg
                viewBox="0 0 220 260"
                className="w-[175px] h-auto stroke-[#21170F] fill-none overflow-visible -mt-16 opacity-80"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="108" y1="-220" x2="108" y2="70" />
                <line x1="112" y1="-220" x2="112" y2="70" />
                <path d="M102 70 h16 l2 10 h-20 Z" />
                <path d="M16 212 C16 142, 58 80, 110 80 C162 80, 204 142, 204 212" />
                <ellipse cx="110" cy="214" rx="94" ry="18" />
              </svg>
            </div>
          </div>

          <div className="relative z-10 max-w-[1400px] w-full mx-auto pt-4">
            <GiantWord
              text="reserve"
              active={idx === 3}
              className="text-[clamp(4.2rem,14vw,12rem)] -ml-1"
            />
          </div>
        </section>
      </motion.div>
    </div>
  );
}
