"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Users, Maximize2, Bed, Check } from "lucide-react";
import { Room } from "@/types";
import SpatialCard from "@/components/common/SpatialCard";

interface RoomCardProps {
  room: Room;
}

export default function RoomCard({ room }: RoomCardProps) {
  return (
    <SpatialCard intensity={6} className="rounded-3xl">
      <div className="group rounded-3xl spatial-glass overflow-hidden flex flex-col h-full text-[#F5F3EF] hover:border-[#E8B882]/40 transition-colors duration-300">
        {/* Room Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <Image
            src={room.image}
            alt={room.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/85 via-[#070908]/20 to-transparent" />

          <div className="absolute top-4 right-4 bg-[#070908]/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#E8B882]/35 text-xs">
            <span className="text-[#E8B882] font-semibold">{room.formattedPrice}</span>
            <span className="text-[10px] text-[#9BA39D]"> / night</span>
          </div>

          <div className="absolute bottom-4 left-4">
            <span className="text-[10px] tracking-[0.2em] uppercase bg-[#070908]/65 backdrop-blur-md px-3 py-1 rounded-full text-[#F5F3EF] border border-white/15">
              {room.view}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className="p-6 sm:p-7 flex flex-col flex-grow justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#9BA39D] mb-4 pb-3 border-b border-white/[0.08]">
              <span className="inline-flex items-center space-x-1">
                <Users className="w-3.5 h-3.5 text-[#E8B882]" />
                <span>{room.capacity}</span>
              </span>
              <span className="inline-flex items-center space-x-1">
                <Maximize2 className="w-3.5 h-3.5 text-[#E8B882]" />
                <span>{room.size}</span>
              </span>
              <span className="inline-flex items-center space-x-1">
                <Bed className="w-3.5 h-3.5 text-[#E8B882]" />
                <span>{room.bedType}</span>
              </span>
            </div>

            <h3 className="font-serif text-2xl text-[#F5F3EF] mb-2">{room.name}</h3>
            <p className="text-xs sm:text-sm text-[#9BA39D] font-light leading-relaxed mb-5 line-clamp-3">
              {room.description}
            </p>

            <ul className="space-y-1.5 mb-6 text-xs text-[#F5F3EF]/80">
              {room.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <Check className="w-3.5 h-3.5 text-[#E8B882] shrink-0 mt-0.5" />
                  <span className="font-light">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between">
            <Link
              href={`/booking?room=${room.id}`}
              className="group/cta inline-flex items-center space-x-1.5 text-xs uppercase tracking-[0.18em] text-[#E8B882] hover:text-[#F4D4AE] transition-colors"
            >
              <span>Explore</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </Link>

            <Link
              href={`/booking?room=${room.id}`}
              className="px-5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase bg-[#E8B882] hover:bg-[#F4D4AE] text-[#070908] rounded-full transition-colors"
            >
              Reserve
            </Link>
          </div>
        </div>
      </div>
    </SpatialCard>
  );
}
