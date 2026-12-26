"use client";

import React from "react";
import Image from "next/image";
import {
  Flower2,
  Sunrise,
  HeartHandshake,
  Smile,
  BedDouble,
  Wifi,
  Car,
  Flame,
} from "lucide-react";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import SpatialCard from "@/components/common/SpatialCard";

const experiences = [
  {
    title: "Peaceful Garden",
    description: "Manicured Nilgiri flora, mountain hydrangeas, and stone pathways for calm morning walks.",
    icon: Flower2,
  },
  {
    title: "Panoramic Terrace",
    description: "Open-air vantage point overlooking morning cloud inversions, tea slopes, and starry skies.",
    icon: Sunrise,
  },
  {
    title: "Family-Friendly",
    description: "Safe architecture, warm staff, and thoughtful hospitality crafted for every generation.",
    icon: HeartHandshake,
  },
  {
    title: "Outdoor Play Lawn",
    description: "Dedicated green courtyard where children play freely beneath crisp mountain sunshine.",
    icon: Smile,
  },
  {
    title: "Restorative Sleep",
    description: "Orthopedic mattresses, warm timber finishes, and quiet hillside acoustics for deep rest.",
    icon: BedDouble,
  },
  {
    title: "High-Speed Wi-Fi",
    description: "Dependable wireless connectivity across rooms and lounges for seamless remote work.",
    icon: Wifi,
  },
  {
    title: "Private Parking",
    description: "Spacious, gated on-site parking for personal SUVs, cars, and tourist coaches.",
    icon: Car,
  },
  {
    title: "24/7 Hot Water",
    description: "Instant geyser hot water in every attached bath after chilly Nilgiri trails.",
    icon: Flame,
  },
];

export default function ExperienceSection() {
  return (
    <section className="py-24 sm:py-36 bg-[#070908] text-[#F5F3EF] relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/2 -left-32 w-[480px] h-[480px] glow-forest blur-3xl opacity-55" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <RevealOnScroll direction="up">
            <div className="inline-flex items-center space-x-2.5 text-[10px] uppercase tracking-[0.3em] text-[#E8B882] font-medium mb-4">
              <span className="w-6 h-px bg-[#E8B882]/60" />
              <span>The Nilgiri Experience</span>
              <span className="w-6 h-px bg-[#E8B882]/60" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08}>
            <h2 className="heading-section font-serif font-light text-[#F5F3EF] mb-5">
              Comfort, Nature &amp; Warmth <br />
              <span className="italic text-[#E8B882] font-normal">Harmoniously Combined</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.14}>
            <p className="text-sm sm:text-base text-[#9BA39D] font-light leading-relaxed">
              Every thoughtful detail at Arasan Residency invites you to leave urban urgency behind and move at Kotagiri&apos;s gentle highland rhythm.
            </p>
          </RevealOnScroll>
        </div>

        {/* 3D Tilt Amenities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {experiences.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealOnScroll key={item.title} direction="up" delay={0.04 * idx}>
                <SpatialCard intensity={7} className="rounded-3xl">
                  <div className="h-full p-6 sm:p-7 rounded-3xl spatial-glass hover:border-[#E8B882]/35 transition-colors duration-300 group flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-2xl bg-[#E8B882]/10 border border-[#E8B882]/25 flex items-center justify-center text-[#E8B882] mb-6 group-hover:bg-[#E8B882] group-hover:text-[#070908] transition-all duration-300">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="font-serif text-2xl font-normal text-[#F5F3EF] mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#9BA39D] font-light leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="pt-5 mt-6 border-t border-white/[0.07] flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#E8B882]/80">
                      <span>Complimentary</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E8B882]/70" />
                    </div>
                  </div>
                </SpatialCard>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Asymmetric Visual Moments Bento */}
        <RevealOnScroll direction="up" delay={0.2}>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-5">
            <div className="md:col-span-5 relative h-72 sm:h-80 rounded-3xl overflow-hidden group border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=900&q=80"
                alt="Manicured hillside garden"
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/85 via-[#070908]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#E8B882]">Botanical Courtyard</p>
                <p className="font-serif text-2xl text-[#F5F3EF] mt-0.5">Fragrant Nilgiri Flora</p>
              </div>
            </div>

            <div className="md:col-span-7 relative h-72 sm:h-80 rounded-3xl overflow-hidden group border border-white/10">
              <Image
                src="https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=1200&q=80"
                alt="Emerald tea slopes in Kotagiri"
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/85 via-[#070908]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#E8B882]">Morning Horizons</p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#F5F3EF] mt-0.5">Endless Emerald Tea Ridges</p>
                </div>
                <span className="hidden sm:inline-block px-3.5 py-1.5 rounded-full spatial-pill text-[10px] uppercase tracking-[0.2em] text-[#F5F3EF]/90">
                  Kotagiri Hills
                </span>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
