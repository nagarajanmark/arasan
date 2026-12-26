import React from "react";
import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Location, Phone & Directions",
  description:
    "Contact Arasan Residency in Kotagiri, Nilgiris. Official phone numbers, address at Kamaraj Square, email, Google Maps directions, and direct WhatsApp enquiry.",
};

export default function ContactPage() {
  return <ContactSection />;
}
