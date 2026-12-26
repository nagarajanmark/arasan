"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Compass, ArrowUpRight, Mountain, Check } from "lucide-react";
import { DESTINATIONS } from "@/data/hotelData";
import RevealOnScroll from "@/components/common/RevealOnScroll";

export default function KotagiriSection() {
  const [activeTab, setActiveTab] = useState(DESTINATIONS[0].id);
  const selectedDest = DESTINATIONS.find((d) => d.id === activeTab) || DESTINATIONS[0];

  return (
    <section id="destinations" className="py-24 sm:py-36 bg-[#090C0A] text-[#eff5f0] relative overflow-hidden border-t border-white/[0.06]">
      <div className="pointer-events-none absolute bottom-0 right-0 w-[560px] h-[560px] glow-amber blur-3xl opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <RevealOnScroll direction="up">
              <div className="inline-flex items-center space-x-2.5 text-[10px] uppercase tracking-[0.3em] text-[#E8B882] font-medium mb-4">
                <span className="w-8 h-px bg-[#E8B882]/60" />
                <span>Destination Guide</span>
              </div>
            </RevealOnScroll>
            <RevealOnScroll direction="up" delay={0.08}>
              <h2 className="heading-section font-serif font-light text-[#eff5f0]">
                Discover Kotagiri: <br />
                <span className="italic text-[#E8B882] font-normal">The Nilgiris&apos; Best Kept Secret</span>
              </h2>
            </RevealOnScroll>
          </div>

          <RevealOnScroll direction="up" delay={0.14}>
            <p className="text-sm text-[#9BA39D] max-w-md font-light leading-relaxed">
              The oldest hill retreat in the Nilgiris offers ancient shola forests, twin waterfalls, sacred monoliths, and mist-drenched viewpoints minutes from our doors.
            </p>
          </RevealOnScroll>
        </div>

        {/* Animated Selector Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {DESTINATIONS.map((dest) => {
            const isActive = activeTab === dest.id;
            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => setActiveTab(dest.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isActive
                    ? "text-[#070908] font-semibold"
                    : "text-[#9BA39D] hover:text-[#eff5f0] border border-white/[0.08] bg-white/[0.02]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="dest-active-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E8B882]"
                  />
                )}
                <span className="relative z-10">{dest.name}</span>
              </button>
            );
          })}
        </div>

        {/* Main Spatial Presentation Card */}
        <div className="spatial-glass rounded-[32px] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Image */}
          <div className="lg:col-span-7">
            <div className="relative h-[340px] sm:h-[460px] w-full rounded-2xl overflow-hidden border border-white/10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedDest.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="relative w-full h-full"
                >
                  <Image
                    src={selectedDest.image}
                    alt={selectedDest.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/80 via-transparent to-[#070908]/20" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-4 left-4 spatial-glass-strong px-3.5 py-1.5 rounded-full text-xs text-[#E8B882] flex items-center space-x-1.5">
                <MapPin className="w-3.5 h-3.5" />
                <span>{selectedDest.distance}</span>
              </div>

              {selectedDest.altitude && (
                <div className="absolute top-4 right-4 bg-[#070908]/60 backdrop-blur-xl px-3.5 py-1.5 rounded-full text-xs text-[#eff5f0]/90 border border-white/15 flex items-center space-x-1.5">
                  <Compass className="w-3.5 h-3.5 text-[#E8B882]" />
                  <span>{selectedDest.altitude}</span>
                </div>
              )}

              <div className="absolute bottom-6 left-6 right-6">
                <p className="font-serif text-3xl sm:text-4xl font-light text-[#eff5f0]">
                  {selectedDest.name}
                </p>
              </div>
            </div>
          </div>

          {/* Narrative */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedDest.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-[0.28em] text-[#E8B882] font-medium mb-3">
                  <Mountain className="w-3.5 h-3.5" />
                  <span>Excursion Highlight</span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-light text-[#eff5f0] mb-4">
                  {selectedDest.name}
                </h3>

                <p className="text-sm text-[#9BA39D] leading-relaxed font-light mb-6">
                  {selectedDest.description}
                </p>

                <div className="space-y-2.5 mb-8">
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#E8B882]">
                    Highlights
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {selectedDest.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-[#eff5f0]/85">
                        <Check className="w-3.5 h-3.5 text-[#E8B882] shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-[#9BA39D] font-light">
                Cab hire &amp; guided trails available at reception
              </span>
              <a
                href={`https://wa.me/917530034245?text=${encodeURIComponent(`Hello Arasan Residency, I'd like help planning a visit to ${selectedDest.name}.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center space-x-1.5 text-xs uppercase tracking-[0.2em] font-medium text-[#E8B882] hover:text-[#F4D4AE] transition-colors"
              >
                <span>Plan Excursion</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
