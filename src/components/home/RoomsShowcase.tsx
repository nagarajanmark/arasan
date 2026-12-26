"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, Bed, Users } from "lucide-react";
import { ROOMS } from "@/data/hotelData";
import RevealOnScroll from "@/components/common/RevealOnScroll";

export default function RoomsShowcase() {
  const [activeIndex, setActiveIndex] = useState(1); // Deluxe Room centered by default
  const total = ROOMS.length;

  const next = useCallback(() => setActiveIndex((prev) => (prev + 1) % total), [total]);
  const prev = useCallback(() => setActiveIndex((prev) => (prev - 1 + total) % total), [total]);

  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section id="rooms" className="py-24 sm:py-36 bg-[#090C0A] relative overflow-hidden border-y border-white/[0.06]">
      {/* Atmospheric glows */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] glow-amber blur-3xl opacity-45" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <RevealOnScroll direction="up">
              <div className="inline-flex items-center space-x-2.5 text-[10px] uppercase tracking-[0.3em] text-[#E8B882] font-medium mb-4">
                <span className="w-8 h-px bg-[#E8B882]/60" />
                <span>Curated Sanctuaries</span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.08}>
              <h2 className="heading-section font-serif font-light text-[#eff5f0]">
                The Arasan <span className="italic text-[#E8B882] font-normal">Collection</span>
              </h2>
            </RevealOnScroll>
          </div>

          <RevealOnScroll direction="up" delay={0.14}>
            <div className="flex items-center space-x-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous room"
                className="w-12 h-12 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] hover:text-[#E8B882] flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next room"
                className="w-12 h-12 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] hover:text-[#E8B882] flex items-center justify-center transition-all active:scale-95"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </RevealOnScroll>
        </div>

        {/* 3D Perspective Depth Stage */}
        <div
          className="relative h-[470px] sm:h-[520px] w-full flex items-center justify-center"
          style={{ perspective: "1500px" }}
        >
          {ROOMS.map((room, idx) => {
            const offset = getOffset(idx);
            const isActive = offset === 0;
            const isHidden = Math.abs(offset) > 1;

            return (
              <motion.div
                key={room.id}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                animate={{
                  x: offset === 0 ? "0%" : offset < 0 ? "-64%" : "64%",
                  scale: isActive ? 1 : 0.82,
                  rotateY: offset === 0 ? 0 : offset < 0 ? 22 : -22,
                  z: isActive ? 80 : -140,
                  opacity: isHidden ? 0 : isActive ? 1 : 0.45,
                }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 26,
                  mass: 0.9,
                }}
                style={{
                  transformStyle: "preserve-3d",
                  zIndex: isActive ? 30 : 10,
                  pointerEvents: isHidden ? "none" : "auto",
                }}
                className={`absolute w-[90vw] sm:w-[580px] lg:w-[680px] h-[440px] sm:h-[490px] rounded-[28px] overflow-hidden border transition-colors ${
                  isActive
                    ? "border-[#E8B882]/45 shadow-[0_36px_90px_-20px_rgba(0,0,0,0.95)]"
                    : "border-white/10 cursor-pointer hover:opacity-75"
                }`}
              >
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  priority={isActive}
                  sizes="(max-width: 768px) 92vw, 680px"
                  className="object-cover"
                />

                {/* Cinematic Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#070908] via-[#070908]/45 to-[#070908]/15" />

                {/* Top Badges */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                  <span className="text-[10px] tracking-[0.26em] uppercase font-medium text-[#eff5f0] px-3.5 py-1.5 rounded-full bg-[#070908]/60 backdrop-blur-xl border border-white/15">
                    {room.view}
                  </span>

                  <span className="text-xs font-semibold text-[#070908] bg-[#E8B882] px-4 py-1.5 rounded-full shadow-lg">
                    {room.formattedPrice}
                    <span className="font-normal text-[#070908]/75"> / night</span>
                  </span>
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-6 left-6 right-6 sm:bottom-8 sm:left-8 sm:right-8 text-[#eff5f0]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.28em] text-[#E8B882] mb-1">
                        0{idx + 1} / 0{total}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#eff5f0] leading-tight">
                        {room.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#eff5f0]/75 font-light mt-1.5 max-w-md line-clamp-2">
                        {room.tagline}
                      </p>
                    </div>

                    {isActive && (
                      <Link
                        href={`/booking?room=${room.id}`}
                        className="group inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#E8B882] hover:bg-[#F4D4AE] text-[#070908] text-[11px] font-semibold uppercase tracking-[0.2em] transition-all shrink-0 shadow-[0_0_24px_rgba(232,184,130,0.3)]"
                      >
                        <span>Reserve</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    )}
                  </div>

                  {/* Specs Strip */}
                  <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#eff5f0]/85 font-light">
                    <span className="inline-flex items-center space-x-1.5">
                      <Maximize2 className="w-3.5 h-3.5 text-[#E8B882]" />
                      <span>{room.size}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1.5">
                      <Bed className="w-3.5 h-3.5 text-[#E8B882]" />
                      <span>{room.bedType}</span>
                    </span>
                    <span className="inline-flex items-center space-x-1.5">
                      <Users className="w-3.5 h-3.5 text-[#E8B882]" />
                      <span>{room.capacity}</span>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Selector Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {ROOMS.map((room, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative px-4 py-2 rounded-full text-xs tracking-wider uppercase transition-all ${
                  active
                    ? "text-[#070908] font-semibold"
                    : "text-[#9BA39D] hover:text-[#eff5f0] border border-white/[0.08]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="room-active-tab"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E8B882]"
                  />
                )}
                <span className="relative z-10">{room.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
