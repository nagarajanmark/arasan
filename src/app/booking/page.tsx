import React from "react";
import type { Metadata } from "next";
import BookingInterface from "@/components/booking/BookingInterface";

export const metadata: Metadata = {
  title: "Reserve Your Stay | Arasan Residency Kotagiri",
  description:
    "Reserve your stay at Arasan Residency, Kotagiri. Choose from Premium Rooms, Deluxe Rooms, Arasan Suites, and Dormitory stays with direct enquiry confirmations and WhatsApp support.",
};

export default function BookingPage() {
  return <BookingInterface />;
}
