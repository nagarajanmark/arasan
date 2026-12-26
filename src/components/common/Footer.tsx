"use client";

import React from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, MessageSquare, ArrowUpRight, Compass, ShieldCheck } from "lucide-react";
import { HOTEL_INFO, DESTINATIONS, ROOMS } from "@/data/hotelData";

export default function Footer() {
  return (
    <footer className="relative bg-[#e7ebe8] text-[#10291a] pt-24 pb-10 border-t border-[#10291a]/10 overflow-hidden">
      {/* Subtle Top Glow */}
      <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[220px] glow-amber blur-3xl opacity-60" />

      {/* Monumental Watermark */}
      <div className="pointer-events-none select-none absolute left-1/2 -translate-x-1/2 bottom-0 font-serif text-[clamp(6rem,18vw,17rem)] leading-[0.78] tracking-[0.06em] text-[#10291a]/[0.035] whitespace-nowrap">
        ARASAN
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-[#10291a]/10">
          {/* Column 1: Brand */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-block group">
              <span className="font-serif text-4xl sm:text-5xl tracking-[0.14em] text-[#10291a] group-hover:text-[#2c4434] transition-colors duration-300 font-light uppercase">
                Arasan
              </span>
              <span className="block text-[10px] tracking-[0.38em] uppercase text-[#2c4434] font-semibold mt-1">
                Residency • Kotagiri • The Nilgiris
              </span>
            </Link>

            <p className="text-sm text-[#4a5a4f] leading-relaxed font-light max-w-md">
              A serene hillside sanctuary nestled in the emerald tea slopes of Kotagiri. Timeless Nilgiri warmth, spatial comfort, and restorative mountain quietude.
            </p>

            <div className="inline-flex items-center space-x-2.5 px-4 py-2 rounded-full spatial-pill text-xs text-[#10291a]/85">
              <Compass className="w-3.5 h-3.5 text-[#2c4434] animate-spin-slow" />
              <span>1,793m Elevation • Year-Round Mist (12°C–24°C)</span>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={HOTEL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.18em] px-5 py-2.5 rounded-full spatial-pill hover:border-[#2c4434]/50 text-[#10291a] transition-all duration-300"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#2c4434]" />
                <span>WhatsApp Concierge</span>
              </a>

              <Link
                href="/booking"
                className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.18em] px-5 py-2.5 rounded-full bg-[#10291a] text-white font-semibold hover:bg-[#2c4434] transition-all duration-300"
              >
                <span>Reserve Stay</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Column 2: Rooms */}
          <div className="space-y-4">
            <h3 className="text-[11px] tracking-[0.28em] text-[#2c4434] uppercase font-semibold">
              Suites &amp; Stays
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#4a5a4f]">
              {ROOMS.map((room) => (
                <li key={room.id}>
                  <Link
                    href={`/booking?room=${room.id}`}
                    className="hover:text-[#10291a] transition-colors flex items-center justify-between group"
                  >
                    <span>{room.name}</span>
                    <span className="text-[11px] text-[#4a5a4f]/75 group-hover:text-[#2c4434] transition-colors">
                      {room.formattedPrice}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Destinations */}
          <div className="space-y-4">
            <h3 className="text-[11px] tracking-[0.28em] text-[#2c4434] uppercase font-semibold">
              Explore Kotagiri
            </h3>
            <ul className="space-y-3 text-sm font-light text-[#4a5a4f]">
              {DESTINATIONS.map((dest) => (
                <li key={dest.id}>
                  <Link
                    href="/#rooms"
                    className="hover:text-[#10291a] transition-colors flex items-center justify-between group"
                  >
                    <span>{dest.name}</span>
                    <span className="text-[11px] text-[#4a5a4f]/70 group-hover:text-[#2c4434]">
                      {dest.distance.split(" ")[0]} km
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Official Contact */}
          <div className="space-y-4">
            <h3 className="text-[11px] tracking-[0.28em] text-[#2c4434] uppercase font-semibold">
              Concierge Desk
            </h3>
            <div className="space-y-3.5 text-sm text-[#4a5a4f] font-light">
              <div className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-[#2c4434] shrink-0 mt-0.5" />
                <span className="text-xs leading-relaxed">{HOTEL_INFO.address.full}</span>
              </div>

              <div className="flex items-start space-x-2.5">
                <Phone className="w-4 h-4 text-[#2c4434] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1">
                  <a href="tel:+917530034245" className="block hover:text-[#10291a] transition-colors">
                    +91 75300 34245
                  </a>
                  <a href="tel:+917530034185" className="block hover:text-[#10291a] transition-colors">
                    +91 75300 34185
                  </a>
                  <a href="tel:+914266455532" className="block hover:text-[#10291a] transition-colors">
                    +91 4266 455532
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-[#2c4434] shrink-0" />
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="text-xs hover:text-[#10291a] transition-colors"
                >
                  {HOTEL_INFO.email}
                </a>
              </div>

              <div className="pt-2 text-[11px] text-[#4a5a4f]/80 flex items-center space-x-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2c4434]" />
                <span>Direct Official Reservation Portal</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-[#4a5a4f] space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Arasan Residency, Kotagiri. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link href="/" className="hover:text-[#2c4434] transition-colors">Home</Link>
            <Link href="/about" className="hover:text-[#2c4434] transition-colors">About</Link>
            <Link href="/gallery" className="hover:text-[#2c4434] transition-colors">Gallery</Link>
            <Link href="/booking" className="hover:text-[#2c4434] transition-colors">Booking</Link>
            <Link href="/contact" className="hover:text-[#2c4434] transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
