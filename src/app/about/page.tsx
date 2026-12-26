import React from "react";
import type { Metadata } from "next";
import AboutEditorial from "@/components/about/AboutEditorial";

export const metadata: Metadata = {
  title: "About Us | Our Story & Hospitality Philosophy",
  description:
    "Learn about Arasan Residency in Kotagiri, The Nilgiris. An authentic boutique stay blending mountain tranquility, genuine hospitality, and thoughtful comfort.",
};

export default function AboutPage() {
  return <AboutEditorial />;
}
