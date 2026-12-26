import React from "react";
import type { Metadata } from "next";
import RoomsEditorial from "@/components/rooms/RoomsEditorial";

export const metadata: Metadata = {
  title: "Rooms & Suites | Arasan Residency Kotagiri",
  description:
    "Explore Premium Rooms, Deluxe Rooms, Arasan Suites, and the Arasan Max Dormitory at Arasan Residency in Kotagiri, The Nilgiris.",
};

export default function RoomsPage() {
  return <RoomsEditorial />;
}
