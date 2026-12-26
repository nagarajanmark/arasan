"use client";

import React from "react";
import Link from "next/link";
import { Calendar, Phone, MessageSquare, ArrowUpRight } from "lucide-react";
import RevealOnScroll from "@/components/common/RevealOnScroll";
import { HOTEL_INFO } from "@/data/hotelData";

export default function HomeCTA() {
  return (
    <section className="relative py-24 sm:py-36 overflow-hidden bg-[#070908] text-[#eff5f0] border-t border-white/[0.06]">
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[460px] glow-amber blur-3xl opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="spatial-glass-strong rounded-[36px] px-6 py-16 sm:py-24 sm:px-14 text-center relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E8B882]/55 to-transparent" />

          <RevealOnScroll direction="up">
            <span className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full spatial-pill text-[10px] uppercase tracking-[0.28em] text-[#E8B882] font-medium mb-6">
              <span>Escape The Ordinary</span>
            </span>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.08}>
            <h2 className="heading-hero font-serif font-light text-[#eff5f0] mb-6">
              Your Hillside Sanctuary <br />
              <span className="italic text-[#E8B882] font-normal">Awaits Your Arrival</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.14}>
            <p className="text-sm sm:text-base text-[#9BA39D] max-w-xl mx-auto font-light leading-relaxed mb-10">
              Reserve directly with Arasan Residency for transparent tariffs, personalized care, and instant WhatsApp assistance from our Kotagiri front desk.
            </p>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.2}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4">
              <Link
                href="/booking"
                className="w-full sm:w-auto group px-8 py-4 rounded-full bg-[#E8B882] hover:bg-[#F4D4AE] text-[#070908] text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_36px_rgba(232,184,130,0.3)] hover:scale-[1.03] inline-flex items-center justify-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve Your Stay</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <a
                href={HOTEL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-4 rounded-full spatial-pill hover:border-[#E8B882]/50 text-[#eff5f0] text-xs font-medium tracking-[0.2em] uppercase transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <MessageSquare className="w-4 h-4 text-[#E8B882]" />
                <span>WhatsApp Desk</span>
              </a>

              <a
                href="tel:+917530034245"
                className="w-full sm:w-auto px-7 py-4 rounded-full border border-white/10 hover:border-white/25 text-[#9BA39D] hover:text-[#eff5f0] text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 inline-flex items-center justify-center space-x-2"
              >
                <Phone className="w-3.5 h-3.5 text-[#E8B882]" />
                <span>+91 75300 34245</span>
              </a>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="up" delay={0.28}>
            <div className="mt-14 pt-8 border-t border-white/[0.08] text-xs text-[#9BA39D] font-light flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <span className="text-[#eff5f0] font-medium">Arasan Residency</span>
              <span>•</span>
              <span>27/133, St. Luke Church Road, Kamaraj Square</span>
              <span>•</span>
              <span>Kotagiri, The Nilgiris – 643217</span>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
