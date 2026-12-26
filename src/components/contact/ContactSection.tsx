"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  Car,
  Navigation,
  Compass,
  ArrowUpRight,
  Clock,
  Sparkles,
} from "lucide-react";
import { HOTEL_INFO } from "@/data/hotelData";

const SOFT = [0.22, 1, 0.36, 1] as const;

const TOPICS = [
  "Room Reservation",
  "Group / Dormitory",
  "Directions & Travel",
  "Family Request",
];

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: TOPICS[0],
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setFormSubmitted(true);
  };

  const whatsappPrefill = encodeURIComponent(
    `Hello Arasan Residency, I'm ${formData.name || "a guest"} (${formData.phone || ""}). Enquiry: ${formData.subject}. ${formData.message}`
  );

  return (
    <div className="bg-[#f6f7f4] text-[#10291a] min-h-screen font-sans">
      {/* ─────────── 01 / Full-Bleed Kotagiri Hills Hero ─────────── */}
      <section className="relative min-h-[58vh] sm:min-h-[64vh] flex items-end overflow-hidden bg-[#10291a]">
        <img
          src="/images/kotagiri-hills-hero.jpg"
          alt="Kotagiri misty hills at Arasan Residency"
          className="absolute inset-0 w-full h-full object-cover object-center scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(16,41,26,0.52) 0%, rgba(16,41,26,0.34) 45%, rgba(16,41,26,0.86) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-36 pb-24 sm:pb-28">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#c6f35c] text-[#10291a] text-[11px] font-bold uppercase tracking-[0.16em]">
              <Sparkles size={12} />
              Concierge Desk
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-medium uppercase tracking-[0.14em]">
              11.4287° N · 76.8776° E · 1,793 M
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, ease: SOFT }}
                className="text-[clamp(2.8rem,6.4vw,5.8rem)] font-bold leading-[0.98] tracking-[-0.03em] text-white"
              >
                Reach our mountain sanctuary.
              </motion.h1>
            </div>
            <div className="lg:col-span-4">
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.1, ease: SOFT }}
                className="text-sm sm:text-base text-white/85 leading-relaxed max-w-sm"
              >
                Speak directly with our Kotagiri front desk at Kamaraj Square for instant bookings, route guidance, and tailored hill stays.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── 02 / Floating Quick-Connect Strip ─────────── */}
      <section className="relative z-20 -mt-12 sm:-mt-14 px-5 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: Phone,
              tag: "Call Reservations",
              title: HOTEL_INFO.phones[0].number,
              sub: "Instant confirmation · 24/7 desk",
              href: `tel:${HOTEL_INFO.phones[0].raw}`,
              external: false,
            },
            {
              icon: MessageSquare,
              tag: "WhatsApp Direct",
              title: "Chat with Concierge",
              sub: "Fastest response for room tariffs",
              href: HOTEL_INFO.whatsappUrl,
              external: true,
            },
            {
              icon: Mail,
              tag: "Email Desk",
              title: HOTEL_INFO.email,
              sub: "Group bookings & custom itineraries",
              href: `mailto:${HOTEL_INFO.email}`,
              external: false,
            },
          ].map(({ icon: Icon, tag, title, sub, href, external }) => (
            <a
              key={tag}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group bg-white rounded-2xl p-6 border border-[#dce2dc] shadow-[0_20px_50px_-24px_rgba(16,41,26,0.22)] hover:border-[#4f8a12] hover:-translate-y-1 transition-all duration-300 flex items-start justify-between gap-4"
            >
              <div className="space-y-2 min-w-0">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4f8a12]">
                  <Icon size={13} />
                  {tag}
                </span>
                <div className="text-lg sm:text-xl font-bold text-[#10291a] truncate">
                  {title}
                </div>
                <p className="text-xs text-[#4a5a4f]">{sub}</p>
              </div>
              <span className="w-9 h-9 rounded-full bg-[#e7ebe8] group-hover:bg-[#c6f35c] text-[#10291a] flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ─────────── 03 / Split Concierge Card + Inquiry Form ─────────── */}
      <section className="py-16 sm:py-24 px-5 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Dark Forest-Green Concierge Card */}
          <div className="lg:col-span-5 bg-[#10291a] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between gap-10 relative overflow-hidden shadow-[0_30px_70px_-28px_rgba(16,41,26,0.45)]">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25 blur-3xl"
              style={{ background: "radial-gradient(circle, #c6f35c 0%, transparent 70%)" }}
            />

            <div className="relative z-10 space-y-8">
              <div>
                <span className="inline-flex px-2.5 py-1 rounded bg-[#c6f35c] text-[#10291a] text-[10px] font-bold uppercase tracking-[0.16em] mb-4">
                  Property Details
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold leading-tight tracking-[-0.02em] text-white">
                  {HOTEL_INFO.name}
                </h2>
                <p className="text-sm text-white/75 mt-2 leading-relaxed">
                  {HOTEL_INFO.address.full}
                </p>
              </div>

              <div className="space-y-5 border-t border-white/15 pt-7">
                <div className="flex items-start gap-3.5">
                  <MapPin size={18} className="text-[#c6f35c] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 mb-1">
                      Landmark
                    </span>
                    <p className="text-sm text-white">
                      Kamaraj Square, St. Luke Church Road, Kotagiri
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone size={18} className="text-[#c6f35c] shrink-0 mt-0.5" />
                  <div className="space-y-1.5 w-full">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-white/55">
                      Official Numbers
                    </span>
                    {HOTEL_INFO.phones.map((item) => (
                      <div key={item.raw} className="flex items-center justify-between gap-2 text-sm">
                        <span className="text-white/70 text-xs">{item.label}</span>
                        <a
                          href={`tel:${item.raw}`}
                          className="font-bold text-white hover:text-[#c6f35c] transition-colors shrink-0"
                        >
                          {item.number}
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock size={18} className="text-[#c6f35c] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-white/55 mb-1">
                      Check-in &amp; Check-out
                    </span>
                    <p className="text-sm text-white">
                      Check-in {HOTEL_INFO.checkInTime} · Check-out {HOTEL_INFO.checkOutTime}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap gap-3 pt-2">
              <a
                href={HOTEL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#c6f35c] hover:bg-[#a9dd3a] text-[#10291a] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <MessageSquare size={14} />
                <span>WhatsApp Now</span>
              </a>
              <a
                href="https://maps.google.com/?q=Arasan+Residency+Kotagiri"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/25 hover:border-[#c6f35c] text-white hover:text-[#c6f35c] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
              >
                <Navigation size={14} />
                <span>Directions</span>
              </a>
            </div>
          </div>

          {/* Right: Crisp White Luxury Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#dce2dc] shadow-[0_24px_60px_-28px_rgba(16,41,26,0.14)] flex flex-col justify-between">
            <div>
              <span className="inline-flex px-2.5 py-1 rounded bg-[#e7ebe8] text-[#2c4434] text-[10px] font-bold uppercase tracking-[0.16em] mb-4">
                Direct Enquiry
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-[#10291a] mb-2">
                Send us a message.
              </h2>
              <p className="text-sm text-[#4a5a4f] mb-8">
                Share your travel dates or questions — our reservations team responds promptly.
              </p>

              {formSubmitted ? (
                <div className="py-10 px-6 rounded-2xl bg-[#f6f7f4] border border-[#dce2dc] text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#c6f35c] text-[#10291a] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-[#10291a]">Enquiry received!</h3>
                  <p className="text-sm text-[#4a5a4f] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#10291a]">{formData.name}</strong>. We will contact you shortly on{" "}
                    <strong className="text-[#2c4434]">{formData.phone}</strong> regarding{" "}
                    <strong className="text-[#10291a]">{formData.subject}</strong>.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`${HOTEL_INFO.whatsappUrl}?text=${whatsappPrefill}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#10291a] hover:bg-[#2c4434] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                    >
                      <MessageSquare size={14} />
                      <span>Also Send on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setFormSubmitted(false)}
                      className="px-5 py-3 rounded-full border border-[#dce2dc] hover:border-[#10291a] text-[#10291a] text-xs font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Topic Selector Chips */}
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4a5a4f] mb-3">
                      Topic
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TOPICS.map((topic) => {
                        const active = formData.subject === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setFormData({ ...formData, subject: topic })}
                            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                              active
                                ? "bg-[#10291a] text-white border-[#10291a]"
                                : "bg-[#f6f7f4] text-[#2c4434] border-[#dce2dc] hover:border-[#10291a]"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <label className="block">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4a5a4f] mb-2">
                        Full Name *
                      </span>
                      <input
                        type="text"
                        required
                        placeholder="Meera Krishnan"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full rounded-xl bg-[#f6f7f4] border border-[#dce2dc] focus:border-[#4f8a12] focus:bg-white px-4 py-3.5 text-sm text-[#10291a] outline-none transition-all"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4a5a4f] mb-2">
                        Phone Number *
                      </span>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98400 12345"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full rounded-xl bg-[#f6f7f4] border border-[#dce2dc] focus:border-[#4f8a12] focus:bg-white px-4 py-3.5 text-sm text-[#10291a] outline-none transition-all"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4a5a4f] mb-2">
                      Email Address (Optional)
                    </span>
                    <input
                      type="email"
                      placeholder="meera@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-xl bg-[#f6f7f4] border border-[#dce2dc] focus:border-[#4f8a12] focus:bg-white px-4 py-3.5 text-sm text-[#10291a] outline-none transition-all"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#4a5a4f] mb-2">
                      Your Message
                    </span>
                    <textarea
                      rows={4}
                      placeholder="Preferred check-in dates, number of guests, room preference..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full rounded-xl bg-[#f6f7f4] border border-[#dce2dc] focus:border-[#4f8a12] focus:bg-white px-4 py-3.5 text-sm text-[#10291a] outline-none resize-none transition-all"
                    />
                  </label>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#10291a] hover:bg-[#4f8a12] text-white text-xs font-bold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                    >
                      <Send size={14} />
                      <span>Send Enquiry</span>
                    </button>
                    <a
                      href={`${HOTEL_INFO.whatsappUrl}?text=${whatsappPrefill}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#e7ebe8] hover:bg-[#c6f35c] text-[#10291a] text-xs font-bold uppercase tracking-[0.14em] transition-colors"
                    >
                      <MessageSquare size={14} />
                      <span>Send via WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────── 04 / Interactive Map & Route Guide Band ─────────── */}
      <section className="bg-[#e7ebe8] border-t border-[#dce2dc] py-20 sm:py-24 px-5 sm:px-10 lg:px-16">
        <div className="max-w-[1400px] mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="inline-flex px-2.5 py-1 rounded bg-[#c6f35c] text-[#10291a] text-[10px] font-bold uppercase tracking-[0.16em] mb-3">
                Location &amp; Routes
              </span>
              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em] text-[#10291a]">
                Find Arasan Residency.
              </h2>
              <p className="text-xs sm:text-sm text-[#4a5a4f] mt-2 flex items-center gap-2">
                <Navigation size={14} className="text-[#4f8a12]" />
                Kamaraj Square, St. Luke Church Road · 11.4287° N, 76.8776° E
              </p>
            </div>
            <a
              href="https://maps.google.com/?q=Arasan+Residency+Kotagiri"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#10291a] hover:bg-[#4f8a12] text-white text-xs font-bold uppercase tracking-[0.14em] transition-colors shrink-0"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="w-full h-[380px] sm:h-[440px] rounded-3xl overflow-hidden border border-[#dce2dc] bg-white shadow-[0_24px_60px_-28px_rgba(16,41,26,0.2)]">
            <iframe
              src={HOTEL_INFO.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map location of Arasan Residency Kotagiri"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-[#dce2dc] space-y-5">
              <div className="flex items-center gap-2.5 text-[#4f8a12]">
                <Car size={20} />
                <h3 className="text-2xl font-bold text-[#10291a]">Driving Routes</h3>
              </div>
              <div className="divide-y divide-[#dce2dc]">
                {[
                  {
                    title: "From Coimbatore Airport / Junction (70 km)",
                    body: "Take NH 181 to Mettupalayam, then ascend the calm Kotagiri Ghat Road directly to Kamaraj Square.",
                  },
                  {
                    title: "From Ooty (29 km)",
                    body: "Follow the Kotagiri–Ooty ridge road via Dodabetta junction (~50 minutes).",
                  },
                  {
                    title: "From Coonoor (21 km)",
                    body: "Take the scenic Coonoor–Kotagiri route via Bandishola (~40 minutes).",
                  },
                ].map((d) => (
                  <div key={d.title} className="py-4 first:pt-1 last:pb-0">
                    <strong className="text-sm font-bold text-[#10291a] block mb-1">{d.title}</strong>
                    <p className="text-xs sm:text-sm text-[#4a5a4f] leading-relaxed">{d.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-[#dce2dc] space-y-5">
              <div className="flex items-center gap-2.5 text-[#4f8a12]">
                <Compass size={20} />
                <h3 className="text-2xl font-bold text-[#10291a]">Nearby Landmarks</h3>
              </div>
              <div className="divide-y divide-[#dce2dc]">
                {[
                  { name: "John Sullivan Memorial", dist: "2.5 km · 5 min" },
                  { name: "Longwood Shola Forest", dist: "3.0 km · 8 min" },
                  { name: "Elk Falls & Valley", dist: "7.0 km · 15 min" },
                  { name: "Catherine Falls", dist: "8.0 km · 18 min" },
                  { name: "Kodanad View Point", dist: "18.0 km · 35 min" },
                  { name: "Rangasamy Peak & Pillar", dist: "20.0 km · 40 min" },
                ].map((s) => (
                  <div key={s.name} className="py-3.5 first:pt-1 last:pb-0 flex items-center justify-between gap-4 text-sm">
                    <span className="text-[#10291a] font-medium">{s.name}</span>
                    <span className="px-3 py-1 rounded-full bg-[#e7ebe8] text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#2c4434] shrink-0">
                      {s.dist}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
