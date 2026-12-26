import React from "react";
import type { Metadata } from "next";
import NearbyShowcase from "@/components/nearby/NearbyShowcase";

export const metadata: Metadata = {
  title: "Near Places | Kotagiri Sightseeing Guide",
  description:
    "Discover Kodanad View Point, Catherine Falls, Longwood Shola, Elk Falls, Rangasamy Pillar, and John Sullivan Memorial near Arasan Residency, Kotagiri.",
};

export default function NearbyPage() {
  return <NearbyShowcase />;
}
