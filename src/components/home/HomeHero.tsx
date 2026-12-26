"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronDown, Compass, Mountain, Thermometer } from "lucide-react";

export default function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#070908]"
    >
      {/* 1. Scroll-Driven Parallax Background Video & Atmosphere */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85"
          className="absolute inset-0 w-full h-full object-cover object-center"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
          <Image
            src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=2400&q=85"
            alt="Misty Nilgiri ridges around Arasan Residency, Kotagiri"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </video>

        {/* Deep Obsidian & Mist Cinematic Overlays */}
        <div className="absolute inset-0 bg-[#070908]/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#070908]/75 via-[#070908]/20 to-[#070908]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(7,9,8,0.72)_100%)]" />
      </motion.div>

      {/* Atmospheric Floating Glow Orbs */}
      <div className="pointer-events-none absolute top-1/4 -left-32 w-[500px] h-[500px] glow-amber blur-3xl opacity-60 z-10" />
      <div className="pointer-events-none absolute bottom-10 -right-24 w-[480px] h-[480px] glow-forest blur-3xl opacity-65 z-10" />

      {/* 2. Foreground Spatial Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center pt-24 pb-16"
      >
        {/* Top Micro Coordinate Pill */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center space-x-2.5 px-4 py-1.5 rounded-full spatial-pill text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-[#E8B882] font-medium mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E8B882] animate-subtle-pulse" />
          <span>11.4287° N, 76.8776° E • Kotagiri, The Nilgiris</span>
        </motion.div>

        {/* Monumental Editorial Display Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="heading-display font-serif font-light text-[#eff5f0] tracking-tight mb-7 max-w-5xl"
        >
          Stillness Above <br />
          <span className="italic text-[#E8B882] font-normal">the Nilgiri Clouds</span>
        </motion.h1>

        {/* Refined Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.36, ease: [0.16, 1, 0.3, 1] }}
          className="text-sm sm:text-base md:text-lg text-[#eff5f0]/80 font-light max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          An intimate hillside residency perched at 1,793 meters amidst ancient shola canopies, emerald tea ridges, and timeless mountain warmth.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-14"
        >
          <Link
            href="/booking"
            className="w-full sm:w-auto group inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#E8B882] hover:bg-[#F4D4AE] text-[#070908] text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 shadow-[0_0_40px_rgba(232,184,130,0.3)] hover:shadow-[0_0_55px_rgba(232,184,130,0.5)] hover:scale-[1.03] active:scale-95"
          >
            <span>Reserve Your Stay</span>
            <ArrowUpRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            href="/gallery"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full spatial-pill hover:border-[#E8B882]/50 text-[#eff5f0] hover:text-[#E8B882] text-xs font-medium uppercase tracking-[0.2em] transition-all duration-300 hover:scale-[1.03] active:scale-95"
          >
            <span>Enter 3D Gallery</span>
          </Link>
        </motion.div>

        {/* Spatial Telemetry Ribbon */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
          className="spatial-glass rounded-full px-5 sm:px-8 py-3.5 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-2 text-[11px] sm:text-xs text-[#eff5f0]/85"
        >
          <span className="inline-flex items-center space-x-2">
            <Mountain className="w-3.5 h-3.5 text-[#E8B882]" />
            <span className="tracking-wider uppercase">1,793 m Elevation</span>
          </span>
          <span className="hidden sm:inline-block w-px h-3.5 bg-white/15" />
          <span className="inline-flex items-center space-x-2">
            <Thermometer className="w-3.5 h-3.5 text-[#E8B882]" />
            <span className="tracking-wider uppercase">12°C – 24°C Year-Round</span>
          </span>
          <span className="hidden sm:inline-block w-px h-3.5 bg-white/15" />
          <span className="inline-flex items-center space-x-2">
            <Compass className="w-3.5 h-3.5 text-[#E8B882]" />
            <span className="tracking-wider uppercase">4 Bespoke Room Tiers</span>
          </span>
        </motion.div>
      </motion.div>

      {/* 3. Subtle Bottom Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.9 }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20"
      >
        <a
          href="#welcome"
          className="flex flex-col items-center text-[#E8B882]/80 hover:text-[#E8B882] transition-colors group"
          aria-label="Scroll to sanctuary overview"
        >
          <span className="text-[9px] tracking-[0.32em] uppercase font-medium mb-1.5">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </a>
      </motion.div>
    </section>
  );
}
