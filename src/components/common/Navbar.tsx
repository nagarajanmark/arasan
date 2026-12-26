"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight, Compass } from "lucide-react";
import { HOTEL_INFO, NAV_LINKS } from "@/data/hotelData";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-3 sm:px-6 lg:px-8 ${
          isScrolled ? "pt-3" : "pt-5 sm:pt-6"
        }`}
      >
        <div className="max-w-6xl mx-auto">
          <div
            className={`relative rounded-full px-4 sm:px-6 py-2.5 sm:py-3 flex items-center justify-between transition-all duration-500 ${
              isScrolled
                ? "spatial-glass-strong shadow-[0_18px_46px_-18px_rgba(16, 41, 26,0.2)]"
                : "bg-white/80 backdrop-blur-2xl border border-[#10291a]/10 shadow-[0_12px_36px_-16px_rgba(16, 41, 26,0.16)]"
            }`}
          >
            {/* Brand Emblem & Wordmark */}
            <Link
              href="/"
              className="group flex items-center space-x-3 focus:outline-none"
              aria-label="Arasan Residency Home"
            >
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#4f8a12]/45 bg-[#4f8a12]/10 flex items-center justify-center text-[#2c4434] group-hover:scale-105 group-hover:border-[#4f8a12] transition-all duration-300 p-1.5">
                <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
                  <circle cx="16" cy="16" r="13.5" strokeOpacity="0.45" />
                  <path d="M16 6.5L9.5 22H22.5L16 6.5Z" strokeLinejoin="round" />
                  <path d="M16 6.5V22" strokeOpacity="0.6" />
                  <circle cx="21.5" cy="11.5" r="1.6" fill="#4f8a12" stroke="none" />
                  <path d="M6.5 22.5C11 21.2 21 21.2 25.5 22.5" strokeLinecap="round" />
                </svg>
              </div>

              <div className="flex flex-col text-left">
                <span className="font-serif text-lg sm:text-xl font-medium tracking-[0.14em] text-[#10291a] leading-none uppercase">
                  Arasan
                </span>
                <span className="text-[9px] tracking-[0.32em] uppercase text-[#2c4434] font-semibold mt-1">
                  Kotagiri • 1793m
                </span>
              </div>
            </Link>

            {/* Desktop Spatial Navigation Pill Bar */}
            <nav
              className="hidden md:flex items-center space-x-1 p-1 rounded-full bg-[#10291a]/[0.045] border border-[#10291a]/[0.07]"
              aria-label="Main Navigation"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : link.href.startsWith("/#")
                    ? false
                    : pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-1.5 rounded-full text-xs tracking-wider uppercase transition-colors duration-300 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-[#10291a]/75 hover:text-[#10291a] font-medium"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-[#10291a] shadow-[0_6px_16px_-4px_rgba(16, 41, 26,0.3)]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-3">
              <Link
                href="/booking"
                className="group relative inline-flex items-center justify-center px-5 py-2.5 rounded-full text-[11px] font-semibold tracking-[0.18em] uppercase text-white bg-[#10291a] hover:bg-[#2c4434] transition-all duration-300 shadow-[0_8px_22px_-6px_rgba(16, 41, 26,0.35)] active:scale-95"
              >
                <span>Reserve</span>
                <ArrowUpRight className="w-3.5 h-3.5 ml-1.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Mobile Controls */}
            <div className="flex md:hidden items-center space-x-2">
              <Link
                href="/booking"
                className="px-4 py-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-white bg-[#10291a] rounded-full"
              >
                Book
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="p-2 rounded-full border border-[#10291a]/15 bg-[#10291a]/5 text-[#10291a] hover:border-[#4f8a12]/60 transition-colors focus:outline-none"
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Spatial Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#f6f7f4]/98 backdrop-blur-3xl text-[#10291a] flex flex-col justify-between pt-28 pb-10 px-6 md:hidden overflow-y-auto"
          >
            {/* Ambient Glow */}
            <div className="pointer-events-none fixed top-20 right-0 w-72 h-72 glow-amber blur-3xl opacity-60" />

            <div className="space-y-8 relative z-10">
              <div className="flex items-center space-x-2 text-[10px] tracking-[0.3em] uppercase text-[#2c4434]">
                <Compass className="w-3.5 h-3.5 animate-spin-slow" />
                <span>Navigation • Kotagiri</span>
              </div>

              <nav className="flex flex-col space-y-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group py-3 border-b border-[#10291a]/10 flex items-center justify-between"
                    >
                      <span className="font-serif text-4xl font-light text-[#10291a] group-hover:text-[#2c4434] transition-colors">
                        {link.label}
                      </span>
                      <ArrowUpRight className="w-5 h-5 text-[#2c4434]/70 group-hover:text-[#2c4434] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <Link
                href="/booking"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center py-4 px-6 text-xs font-semibold tracking-[0.22em] uppercase text-white bg-[#10291a] hover:bg-[#2c4434] rounded-full shadow-[0_12px_28px_-8px_rgba(16, 41, 26,0.28)] transition-all"
              >
                <span>Reserve Your Stay</span>
                <ArrowUpRight className="w-4 h-4 ml-2" />
              </Link>
            </div>

            <div className="pt-8 border-t border-[#10291a]/10 space-y-1.5 text-xs text-[#4a5a4f] relative z-10">
              <p className="font-serif text-lg text-[#10291a]">{HOTEL_INFO.name}</p>
              <p>{HOTEL_INFO.address.full}</p>
              <p className="text-[#2c4434] font-medium pt-1">
                +91 75300 34245 / +91 75300 34185
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
