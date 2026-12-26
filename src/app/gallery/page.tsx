import React from "react";
import type { Metadata } from "next";
import ArasanGalleryShowcase from "@/components/gallery/ArasanGalleryShowcase";

export const metadata: Metadata = {
  title: "Gallery | Photography of Arasan Residency & Kotagiri",
  description:
    "Explore Arasan Residency in an interactive gallery — guest rooms, serene gardens, panoramic mountain terraces, and the natural marvels of Kotagiri.",
};

export default function GalleryPage() {
  return <ArasanGalleryShowcase />;
}
