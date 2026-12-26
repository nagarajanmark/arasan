"use client";

import React from "react";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/hotelData";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import SpatialCard from "@/components/common/SpatialCard";

export default function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-32 bg-[#070908] text-[#eff5f0] relative overflow-hidden border-t border-white/[0.06]">
      <div className="pointer-events-none absolute top-0 left-1/4 w-[480px] h-[300px] glow-amber blur-3xl opacity-30" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <RevealOnScroll direction="up">
            <div className="inline-flex items-center space-x-2.5 text-[10px] uppercase tracking-[0.3em] text-[#E8B882] font-medium mb-4">
              <span className="w-6 h-px bg-[#E8B882]/60" />
              <span>Guest Reflections</span>
              <span className="w-6 h-px bg-[#E8B882]/60" />
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="up" delay={0.08}>
            <h2 className="heading-section font-serif font-light text-[#eff5f0]">
              Stories From <span className="italic text-[#E8B882] font-normal">the Hills</span>
            </h2>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <RevealOnScroll key={t.id} direction="up" delay={0.08 * idx}>
              <SpatialCard intensity={6} className="rounded-3xl">
                <div className="h-full p-7 sm:p-8 rounded-3xl spatial-glass flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <Quote className="w-7 h-7 text-[#E8B882]/55" />
                      <div className="flex items-center space-x-0.5 text-[#E8B882]">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="font-serif text-lg sm:text-xl font-light leading-relaxed text-[#eff5f0]/90 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="pt-6 mt-8 border-t border-white/[0.08] flex items-end justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-[#eff5f0]">{t.author}</p>
                      <p className="text-xs text-[#9BA39D] mt-0.5">{t.location}</p>
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#E8B882] px-3 py-1 rounded-full bg-[#E8B882]/10 border border-[#E8B882]/25 shrink-0">
                      {t.stayed}
                    </span>
                  </div>
                </div>
              </SpatialCard>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
