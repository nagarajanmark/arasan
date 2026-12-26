"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import {
  CheckCircle,
  MessageSquare,
  ShieldCheck,
  Clock,
  Phone,
  X,
  ArrowRight,
} from "lucide-react";
import { ROOMS, HOTEL_INFO } from "@/data/hotelData";
import { Room } from "@/types";

const SOFT = [0.22, 1, 0.36, 1] as const;

function BookingContent() {
  const searchParams = useSearchParams();
  const initialRoomId = searchParams.get("room") || "deluxe-room";

  const [selectedRoomId, setSelectedRoomId] = useState<string>(initialRoomId);
  const [checkInDate, setCheckInDate] = useState<string>("");
  const [checkOutDate, setCheckOutDate] = useState<string>("");
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [roomsCount, setRoomsCount] = useState<number>(1);

  const [guestName, setGuestName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [specialRequests, setSpecialRequests] = useState<string>("");

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [enquiryRefId, setEnquiryRefId] = useState<string>("");

  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    const dayAfter = new Date(tomorrow);
    dayAfter.setDate(tomorrow.getDate() + 2);
    const formatDate = (d: Date) => d.toISOString().split("T")[0];
    setCheckInDate(formatDate(tomorrow));
    setCheckOutDate(formatDate(dayAfter));
  }, []);

  useEffect(() => {
    const roomParam = searchParams.get("room");
    if (roomParam && ROOMS.some((r) => r.id === roomParam)) {
      setSelectedRoomId(roomParam);
    }
  }, [searchParams]);

  const selectedRoom: Room = useMemo(
    () => ROOMS.find((r) => r.id === selectedRoomId) || ROOMS[0],
    [selectedRoomId],
  );

  const numberOfNights = useMemo(() => {
    if (!checkInDate || !checkOutDate) return 1;
    const diff = Math.ceil(
      (new Date(checkOutDate).getTime() - new Date(checkInDate).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    return diff > 0 ? diff : 1;
  }, [checkInDate, checkOutDate]);

  const baseRate = selectedRoom.price * numberOfNights * roomsCount;
  const estimatedTax = Math.round(baseRate * 0.12);
  const estimatedTotal = baseRate + estimatedTax;

  const handleSubmitEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !phone) return;
    setEnquiryRefId(`AR-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`);
    setIsSubmitted(true);
  };

  const generateWhatsAppLink = () => {
    const ref = enquiryRefId || `AR-${new Date().getFullYear()}`;
    const message = `*Arasan Residency Reservation Enquiry*
---------------------------------------
*Ref:* ${ref}
*Guest Name:* ${guestName || "Guest"}
*Contact:* ${phone || "Not specified"}
*Email:* ${email || "Not specified"}
*Room Category:* ${selectedRoom.name}
*Check-in:* ${checkInDate}
*Check-out:* ${checkOutDate} (${numberOfNights} night${numberOfNights > 1 ? "s" : ""})
*Guests:* ${adults} Adult(s), ${children} Child(ren)
*Number of Rooms:* ${roomsCount}
*Estimated Amount:* ₹${estimatedTotal.toLocaleString("en-IN")} (incl. taxes)
${specialRequests ? `*Special Requests:* ${specialRequests}` : ""}
---------------------------------------
Please confirm room availability and payment details. Thank you!`;

    return `https://wa.me/917530034245?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="bg-[#f6f7f4] text-[#10291a] min-h-screen">
      {/* Editorial Hero */}
      <section className="pt-36 sm:pt-44 pb-12 sm:pb-16 px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#10291a]/12 pb-12 sm:pb-16">
          <div className="lg:col-span-8">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: SOFT }}
              className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2c4434] mb-5"
            >
              <b>Direct</b> / Reservations
            </motion.span>
            <h1 className="font-serif font-light text-[clamp(3rem,6.8vw,6.2rem)] leading-[0.98] tracking-[-0.025em]">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, ease: SOFT }}
                >
                  Reserve your
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-[#2c4434]"
                  initial={{ y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.9, delay: 0.08, ease: SOFT }}
                >
                  hillside stay.
                </motion.span>
              </span>
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm sm:text-base text-[#4a5a4f] font-light leading-relaxed max-w-sm">
              Zero upfront card payment required. Every enquiry is confirmed personally by our Kotagiri front desk.
            </p>
          </div>
        </div>
      </section>

      {/* Main Reservation Flow */}
      <section className="px-6 sm:px-10 lg:px-16 max-w-[1400px] mx-auto pb-24 sm:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
          {/* Left: Form Steps */}
          <form onSubmit={handleSubmitEnquiry} className="lg:col-span-7 space-y-16">
            {/* Step 01 */}
            <div className="space-y-8">
              <div className="border-b border-[#10291a]/12 pb-4">
                <span className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2c4434] mb-1">
                  <b>01</b> / Dates &amp; Guests
                </span>
                <h2 className="font-serif text-3xl font-light">When are you visiting?</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Check-in Date
                  </span>
                  <input
                    type="date"
                    value={checkInDate}
                    onChange={(e) => setCheckInDate(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none"
                  />
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Check-out Date
                  </span>
                  <input
                    type="date"
                    value={checkOutDate}
                    onChange={(e) => setCheckOutDate(e.target.value)}
                    required
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none"
                  />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Adults
                  </span>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Children
                  </span>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none cursor-pointer"
                  >
                    {[0, 1, 2, 3, 4].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Rooms
                  </span>
                  <select
                    value={roomsCount}
                    onChange={(e) => setRoomsCount(Number(e.target.value))}
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none cursor-pointer"
                  >
                    {[1, 2, 3, 4, 5].map((n) => (
                      <option key={n} value={n}>{n}</option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            {/* Step 02 */}
            <div className="space-y-8">
              <div className="border-b border-[#10291a]/12 pb-4">
                <span className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2c4434] mb-1">
                  <b>02</b> / Sanctuary
                </span>
                <h2 className="font-serif text-3xl font-light">Select your room.</h2>
              </div>

              <div className="divide-y divide-[#10291a]/12 border-b border-[#10291a]/12">
                {ROOMS.map((room, i) => {
                  const isSelected = selectedRoomId === room.id;
                  return (
                    <button
                      type="button"
                      key={room.id}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`w-full text-left py-5 flex items-center gap-5 transition-colors cursor-pointer ${
                        isSelected ? "text-[#10291a]" : "text-[#4a5a4f] hover:text-[#10291a]"
                      }`}
                    >
                      <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 bg-[#dce2dc]">
                        <img src={room.image} alt={room.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-semibold tracking-[0.16em] text-[#2c4434]">
                            0{i + 1}
                          </span>
                          <h3 className="font-serif text-2xl font-light truncate">{room.name}</h3>
                        </div>
                        <p className="text-xs text-[#4a5a4f] mt-0.5">
                          {room.capacity} · {room.size}
                        </p>
                      </div>
                      <div className="text-right shrink-0 flex items-center gap-3">
                        <span className="font-serif text-2xl text-[#10291a]">
                          {room.formattedPrice}
                        </span>
                        <span
                          className={`w-5 h-5 rounded-full border grid place-items-center transition-colors ${
                            isSelected
                              ? "border-[#2c4434] bg-[#2c4434] text-white"
                              : "border-[#10291a]/25"
                          }`}
                        >
                          {isSelected && <CheckCircle size={13} />}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 03 */}
            <div className="space-y-8">
              <div className="border-b border-[#10291a]/12 pb-4">
                <span className="block text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2c4434] mb-1">
                  <b>03</b> / Guest Details
                </span>
                <h2 className="font-serif text-3xl font-light">Who is staying?</h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Anand Kumar"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none"
                  />
                </label>
                <label className="block">
                  <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                    Mobile Number (WhatsApp) *
                  </span>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                  Email Address
                </span>
                <input
                  type="email"
                  placeholder="anand@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none"
                />
              </label>

              <label className="block">
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#68806c] mb-2">
                  Special Requests (Optional)
                </span>
                <textarea
                  rows={2}
                  placeholder="Arrival time, extra bed, sightseeing help..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full bg-transparent border-b border-[#10291a]/20 focus:border-[#2c4434] py-3 text-base outline-none resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#10291a] hover:bg-[#2c4434] text-white text-xs font-semibold uppercase tracking-[0.2em] transition-colors cursor-pointer"
                >
                  <span>Submit Enquiry</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full border border-[#10291a]/20 hover:border-[#10291a] text-xs font-semibold uppercase tracking-[0.18em] transition-colors"
                >
                  <MessageSquare size={15} className="text-[#2c4434]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </form>

          {/* Right: Sticky Architectural Summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="rounded-[24px] bg-[#e7ebe8] p-7 sm:p-9 space-y-6 border border-[#10291a]/8">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#dce2dc]">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#2c4434] font-semibold">
                  Selected Sanctuary
                </span>
                <h3 className="font-serif text-3xl font-light mt-1">{selectedRoom.name}</h3>
              </div>

              <div className="divide-y divide-[#10291a]/10 border-y border-[#10291a]/10 text-xs">
                {[
                  { label: "Check-in", val: `${checkInDate || "—"} (from ${HOTEL_INFO.checkInTime})` },
                  { label: "Check-out", val: `${checkOutDate || "—"} (until ${HOTEL_INFO.checkOutTime})` },
                  { label: "Duration", val: `${numberOfNights} Night${numberOfNights > 1 ? "s" : ""}` },
                  { label: "Guests", val: `${adults} Adult(s), ${children} Child(ren)` },
                  { label: "Rooms", val: `${roomsCount}` },
                ].map((row) => (
                  <div key={row.label} className="flex justify-between py-2.5">
                    <span className="text-[#4a5a4f]">{row.label}</span>
                    <span className="font-medium text-[#10291a]">{row.val}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#4a5a4f]">
                  <span>{selectedRoom.formattedPrice} × {numberOfNights}n × {roomsCount}r</span>
                  <span className="text-[#10291a]">₹{baseRate.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-[#4a5a4f]">
                  <span>Estimated GST (12%)</span>
                  <span className="text-[#10291a]">₹{estimatedTax.toLocaleString("en-IN")}</span>
                </div>
                <div className="pt-3 border-t border-[#10291a]/12 flex justify-between items-baseline">
                  <span className="font-medium text-[#10291a]">Estimated Total</span>
                  <span className="font-serif text-4xl text-[#2c4434]">
                    ₹{estimatedTotal.toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-[11px] text-[#4a5a4f] font-light pt-2">
                <div className="flex items-center gap-2">
                  <ShieldCheck size={14} className="text-[#2c4434] shrink-0" />
                  <span>Zero advance deposit needed to enquire</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#2c4434] shrink-0" />
                  <span>Personal confirmation within 2 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[#2c4434] shrink-0" />
                  <span>Front Desk: +91 75300 34245</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      {isSubmitted && (
        <div className="fixed inset-0 z-[100] bg-[#10291a]/45 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#f6f7f4] border border-[#10291a]/12 rounded-[28px] p-8 sm:p-10 max-w-lg w-full relative shadow-2xl">
            <button
              type="button"
              onClick={() => setIsSubmitted(false)}
              className="absolute top-5 right-5 p-2 text-[#4a5a4f] hover:text-[#10291a] rounded-full cursor-pointer"
              aria-label="Close confirmation"
            >
              <X size={20} />
            </button>
            <CheckCircle size={32} strokeWidth={1.3} className="text-[#2c4434] mx-auto mb-4" />
            <div className="text-center mb-6">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#2c4434] font-semibold">
                Enquiry Received
              </span>
              <h3 className="font-serif text-3xl text-[#10291a] mt-1">
                Thank you, {guestName}
              </h3>
              <p className="text-xs text-[#4a5a4f] mt-2">
                Reference: <strong className="text-[#2c4434]">{enquiryRefId}</strong>
              </p>
            </div>
            <div className="bg-[#e7ebe8] rounded-2xl p-5 space-y-2 text-xs text-[#4a5a4f] mb-6">
              <div className="flex justify-between">
                <span>Room</span>
                <span className="text-[#10291a] font-medium">{selectedRoom.name} ({roomsCount})</span>
              </div>
              <div className="flex justify-between">
                <span>Dates</span>
                <span className="text-[#10291a] font-medium">{checkInDate} → {checkOutDate}</span>
              </div>
              <div className="flex justify-between border-t border-[#10291a]/10 pt-2">
                <span>Estimated Total</span>
                <span className="text-[#2c4434] font-semibold">₹{estimatedTotal.toLocaleString("en-IN")}</span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="flex-1 py-3 px-4 rounded-full border border-[#10291a]/20 text-xs font-semibold uppercase tracking-[0.16em] cursor-pointer"
              >
                Close
              </button>
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-full bg-[#10291a] hover:bg-[#2c4434] text-white text-xs font-semibold uppercase tracking-[0.16em] flex items-center justify-center gap-1.5"
              >
                <MessageSquare size={14} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingInterface() {
  return (
    <Suspense fallback={<div className="py-36 text-center text-sm text-[#4a5a4f]">Loading reservation portal...</div>}>
      <BookingContent />
    </Suspense>
  );
}
