"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import SpatialCard from "@/components/common/SpatialCard";

export default function WelcomeSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const floatCardY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const mainCardY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      id="welcome"
      ref={containerRef}
      className="py-28 sm:py-36 bg-[#070908] text-[#eff5f0] relative overflow-hidden"
    >
      {/* Background Ambient Depth */}
      <div className="pointer-events-none absolute top-1/3 right-0 w-[520px] h-[520px] glow-amber blur-3xl opacity-40" />
      <div className="pointer-events-none absolute bottom-0 left-0 w-[440px] h-[440px] glow-forest blur-3xl opacity-45" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
          {/* Left Column: Editorial Narrative */}
          <div className="lg:col-span-5 space-y-8">
            <RevealOnScroll direction="up">
              <div className="inline-flex items-center space-x-2.5 text-[10px] uppercase tracking-[0.3em] text-[#E8B882] font-medium">
                <span className="w-8 h-px bg-[#E8B882]/60" />
                <span>The Sanctuary</span>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.08}>
              <h2 className="heading-section font-serif font-light text-[#eff5f0]">
                Where Warmth Meets <br />
                <span className="italic text-[#E8B882] font-normal">the Calm of the Hills</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.16}>
              <p className="text-sm sm:text-base text-[#9BA39D] font-light leading-relaxed max-w-lg">
                Tucked away near Kamaraj Square on St. Luke Church Road, Arasan Residency invites you to experience Kotagiri&apos;s oldest and most serene hill retreat. Wake to cool mountain mist, fragrant eucalyptus air, and heartfelt Nilgiri hospitality.
              </p>
            </RevealOnScroll>

            {/* Architectural Stats Row */}
            <RevealOnScroll direction="up" delay={0.22}>
              <div className="grid grid-cols-3 gap-4 pt-4 pb-6 border-y border-white/[0.08]">
                <div>
                  <span className="font-serif text-3xl sm:text-4xl text-[#E8B882] font-light">1,793</span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9BA39D] mt-1">Meters High</p>
                </div>
                <div>
                  <span className="font-serif text-3xl sm:text-4xl text-[#eff5f0] font-light">04</span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9BA39D] mt-1">Room Tiers</p>
                </div>
                <div>
                  <span className="font-serif text-3xl sm:text-4xl text-[#eff5f0] font-light">24/7</span>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#9BA39D] mt-1">Hot Water</p>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll direction="up" delay={0.28}>
              <div className="flex flex-wrap items-center gap-5">
                <Link
                  href="/about"
                  className="group inline-flex items-center space-x-2 text-xs uppercase tracking-[0.22em] text-[#E8B882] hover:text-[#F4D4AE] transition-colors font-medium"
                >
                  <span>Discover Our Story</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>

                <Link
                  href="/gallery"
                  className="text-xs uppercase tracking-[0.22em] text-[#eff5f0]/65 hover:text-[#eff5f0] border-b border-white/20 hover:border-[#E8B882] pb-0.5 transition-colors"
                >
                  View 3D Gallery
                </Link>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Layered 3D Scroll-Parallax Collage */}
          <div className="lg:col-span-7 relative flex justify-center lg:justify-end pt-8 lg:pt-0">
            <div className="relative w-full max-w-[540px]">
              {/* Rotating Architectural Elevation Seal */}
              <div className="hidden sm:flex absolute -top-9 -right-7 z-30 w-24 h-24 rounded-full spatial-glass-strong items-center justify-center border border-[#E8B882]/35">
                <Compass className="w-6 h-6 text-[#E8B882] animate-spin-slow" />
                <svg className="absolute inset-0 w-full h-full animate-spin-slow" viewBox="0 0 100 100">
                  <defs>
                    <path id="sealPath" d="M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0" />
                  </defs>
                  <text className="fill-[#E8B882]/80 text-[8.5px] uppercase tracking-[2.4px]">
                    <textPath href="#sealPath">KOTAGIRI • NILGIRIS • 1793M •</textPath>
                  </text>
                </svg>
              </div>

              {/* Back Tilted Glass Frame */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-[28px] border border-white/[0.08] bg-white/[0.02] rotate-[3.5deg] translate-x-4 translate-y-4 pointer-events-none"
              />

              {/* Primary Spatial 3D Image Card */}
              <motion.div style={{ y: mainCardY }} className="relative z-10">
                <SpatialCard intensity={6} className="rounded-[28px] overflow-hidden">
                  <div className="relative w-full h-[400px] sm:h-[500px] rounded-[28px] overflow-hidden border border-white/12 shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]">
                    <Image
                      src="https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85"
                      alt="Arasan Residency hillside garden terrace"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/80 via-transparent to-transparent" />
                    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#E8B882]">Terrace &amp; Courtyard</p>
                        <p className="font-serif text-xl sm:text-2xl text-[#eff5f0] mt-0.5">Quietude Above the Valley</p>
                      </div>
                    </div>
                  </div>
                </SpatialCard>
              </motion.div>

              {/* Floating Secondary Depth Card */}
              <motion.div
                style={{ y: floatCardY }}
                className="relative sm:absolute -bottom-8 sm:-bottom-10 sm:-left-14 z-20 mt-4 sm:mt-0 w-44 sm:w-52 h-44 sm:h-52"
              >
                <SpatialCard intensity={10} className="rounded-2xl overflow-hidden">
                  <div className="relative w-full h-full rounded-2xl overflow-hidden border border-[#E8B882]/30 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
                    <Image
                      src="https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=600&q=80"
                      alt="Nilgiri tea estates surrounding Kotagiri"
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/75 via-transparent to-transparent" />
                    <p className="absolute bottom-3 left-3 text-[10px] tracking-[0.2em] uppercase text-[#E8B882] font-medium">
                      Emerald Tea Slopes
                    </p>
                  </div>
                </SpatialCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
