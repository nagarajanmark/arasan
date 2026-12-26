"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Orbit,
  Layers,
  LayoutGrid,
  Play,
  Pause,
  MoveHorizontal,
} from "lucide-react";
import { GALLERY_ITEMS } from "@/data/hotelData";
import { GalleryItem } from "@/types";
import SpatialCard from "@/components/common/SpatialCard";

const CATEGORIES = ["All", "Property", "Rooms", "Interiors", "Garden", "Surroundings", "Kotagiri"] as const;
type ViewMode = "orbit" | "coverflow" | "grid";

export default function GalleryGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [viewMode, setViewMode] = useState<ViewMode>("orbit");
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  // 3D Orbit State
  const [rotation, setRotation] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const dragStartRot = useRef(0);
  const dragMoved = useRef(false);

  // 3D Coverflow State
  const [coverIndex, setCoverIndex] = useState(0);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  // Reset indices safely on filter change
  useEffect(() => {
    setCoverIndex(0);
    setRotation(0);
    setActiveLightboxIndex(null);
  }, [selectedCategory]);

  // Smooth auto-orbit loop
  useEffect(() => {
    if (viewMode !== "orbit" || !autoRotate || isDragging || activeLightboxIndex !== null) return;
    let rafId: number;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setRotation((prev) => prev - dt * 8); // Gentle 8 deg/sec orbit
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [viewMode, autoRotate, isDragging, activeLightboxIndex]);

  // Drag handlers for 3D Orbit
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    dragMoved.current = false;
    dragStartX.current = e.clientX;
    dragStartRot.current = rotation;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 5) dragMoved.current = true;
    setRotation(dragStartRot.current + dx * 0.25);
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  // Lightbox Controls
  const openLightbox = (index: number) => setActiveLightboxIndex(index);
  const closeLightbox = () => setActiveLightboxIndex(null);

  const nextImage = useCallback(() => {
    setActiveLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % filteredItems.length : null
    );
  }, [filteredItems.length]);

  const prevImage = useCallback(() => {
    setActiveLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + filteredItems.length) % filteredItems.length : null
    );
  }, [filteredItems.length]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (activeLightboxIndex !== null) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowRight") nextImage();
        if (e.key === "ArrowLeft") prevImage();
      } else if (viewMode === "coverflow") {
        if (e.key === "ArrowRight") {
          setCoverIndex((prev) => (prev + 1) % filteredItems.length);
        }
        if (e.key === "ArrowLeft") {
          setCoverIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeLightboxIndex, nextImage, prevImage, viewMode, filteredItems.length]);

  useEffect(() => {
    document.body.style.overflow = activeLightboxIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeLightboxIndex]);

  const currentItem: GalleryItem | undefined =
    activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : undefined;

  // Dynamic cylinder radius based on number of items
  const orbitCount = filteredItems.length;
  const angleStep = orbitCount > 0 ? 360 / orbitCount : 0;
  const orbitRadius = Math.max(300, Math.min(560, orbitCount * 46));

  return (
    <div className="space-y-10">
      {/* Control Bar: View Switcher & Category Filter */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-5 spatial-glass rounded-3xl p-4 sm:p-5">
        {/* 3D View Mode Switcher */}
        <div className="flex items-center space-x-1.5 p-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
          {[
            { id: "orbit", label: "3D Orbit", icon: Orbit },
            { id: "coverflow", label: "3D Deck", icon: Layers },
            { id: "grid", label: "Spatial Grid", icon: LayoutGrid },
          ].map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id as ViewMode)}
                className={`relative px-4 py-2 rounded-full text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-colors ${
                  active ? "text-[#070908] font-semibold" : "text-[#9BA39D] hover:text-[#eff5f0]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="gallery-view-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#E8B882]"
                  />
                )}
                <Icon className="w-3.5 h-3.5 relative z-10" />
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full pb-1 lg:pb-0 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-[11px] uppercase tracking-wider whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-white/15 text-[#E8B882] border border-[#E8B882]/45 font-medium"
                    : "text-[#9BA39D] hover:text-[#eff5f0] border border-transparent hover:border-white/10"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================
          MODE 1: 3D CYLINDER ORBIT
      ============================ */}
      {viewMode === "orbit" && (
        <div className="relative rounded-[32px] spatial-glass overflow-hidden py-14 sm:py-20 select-none">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[340px] glow-amber blur-3xl opacity-45" />

          {/* Interactive 3D Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative h-[430px] sm:h-[500px] w-full flex items-center justify-center overflow-hidden ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{ perspective: "1350px", touchAction: "pan-y" }}
          >
            <div
              className="relative w-[240px] sm:w-[270px] h-[310px] sm:h-[340px]"
              style={{
                transformStyle: "preserve-3d",
                transform: `translateZ(-${Math.min(orbitRadius * 0.45, 220)}px) rotateX(-4deg) rotateY(${rotation}deg)`,
              }}
            >
              {filteredItems.map((item, idx) => {
                const angle = idx * angleStep;
                return (
                  <div
                    key={item.id}
                    onClick={() => {
                      if (!dragMoved.current) openLightbox(idx);
                    }}
                    className="group absolute inset-0 rounded-2xl overflow-hidden border border-white/15 hover:border-[#E8B882]/70 shadow-[0_24px_60px_rgba(0,0,0,0.75)] bg-[#0C100E] cursor-pointer transition-colors"
                    style={{
                      transform: `rotateY(${angle}deg) translateZ(${orbitRadius}px)`,
                      backfaceVisibility: "visible",
                    }}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="300px"
                      className="object-cover pointer-events-none transition-transform duration-500 group-hover:scale-105"
                      draggable={false}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/90 via-[#070908]/15 to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3">
                      <span className="text-[9px] uppercase tracking-[0.22em] px-2.5 py-1 rounded-full bg-[#070908]/65 backdrop-blur-md text-[#E8B882] border border-[#E8B882]/30">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                      <p className="font-serif text-lg leading-tight text-[#eff5f0] line-clamp-2">
                        {item.title}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Orbit Controls Bar */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 px-4 relative z-10">
            <span className="inline-flex items-center space-x-2 text-xs text-[#9BA39D]">
              <MoveHorizontal className="w-4 h-4 text-[#E8B882]" />
              <span>Drag to rotate 3D gallery • Click any frame to expand</span>
            </span>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => setRotation((r) => r + angleStep)}
                className="p-2.5 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] transition-colors"
                aria-label="Rotate left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-full spatial-pill hover:border-[#E8B882]/60 text-xs text-[#E8B882] uppercase tracking-wider"
              >
                {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{autoRotate ? "Pause Orbit" : "Auto Orbit"}</span>
              </button>

              <button
                type="button"
                onClick={() => setRotation((r) => r - angleStep)}
                className="p-2.5 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] transition-colors"
                aria-label="Rotate right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================
          MODE 2: 3D COVERFLOW DECK
      ============================ */}
      {viewMode === "coverflow" && filteredItems.length > 0 && (
        <div className="relative rounded-[32px] spatial-glass overflow-hidden py-14 sm:py-20 px-4">
          <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[300px] glow-amber blur-3xl opacity-40" />

          <div
            className="relative h-[420px] sm:h-[500px] w-full flex items-center justify-center"
            style={{ perspective: "1400px" }}
          >
            {filteredItems.map((item, idx) => {
              let diff = idx - coverIndex;
              if (diff > filteredItems.length / 2) diff -= filteredItems.length;
              if (diff < -filteredItems.length / 2) diff += filteredItems.length;
              const absDiff = Math.abs(diff);
              const isVisible = absDiff <= 3;

              return (
                <motion.div
                  key={item.id}
                  onClick={() => {
                    if (diff === 0) openLightbox(idx);
                    else setCoverIndex(idx);
                  }}
                  animate={{
                    x: `${diff * 46}%`,
                    scale: diff === 0 ? 1 : Math.max(0.62, 1 - absDiff * 0.14),
                    rotateY: diff === 0 ? 0 : diff < 0 ? 32 : -32,
                    z: diff === 0 ? 120 : -absDiff * 110,
                    opacity: isVisible ? Math.max(0.18, 1 - absDiff * 0.28) : 0,
                  }}
                  transition={{ type: "spring", stiffness: 210, damping: 28 }}
                  style={{
                    transformStyle: "preserve-3d",
                    zIndex: 20 - absDiff,
                    pointerEvents: isVisible ? "auto" : "none",
                  }}
                  className={`absolute w-[82vw] sm:w-[480px] lg:w-[540px] h-[380px] sm:h-[440px] rounded-3xl overflow-hidden cursor-pointer border ${
                    diff === 0
                      ? "border-[#E8B882]/55 shadow-[0_32px_90px_rgba(0,0,0,0.9)]"
                      : "border-white/10"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 84vw, 560px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/90 via-transparent to-[#070908]/20" />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.22em] px-3 py-1 rounded-full bg-[#070908]/65 backdrop-blur-md text-[#E8B882] border border-[#E8B882]/30">
                      {item.category}
                    </span>
                    {diff === 0 && (
                      <span className="w-8 h-8 rounded-full bg-[#070908]/65 backdrop-blur-md border border-white/20 flex items-center justify-center text-[#eff5f0]">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#eff5f0] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#9BA39D] line-clamp-2">{item.caption}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={() =>
                setCoverIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
              }
              className="w-11 h-11 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] flex items-center justify-center transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs tracking-[0.26em] text-[#E8B882] uppercase font-medium">
              {coverIndex + 1} / {filteredItems.length}
            </span>
            <button
              type="button"
              onClick={() => setCoverIndex((prev) => (prev + 1) % filteredItems.length)}
              className="w-11 h-11 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] flex items-center justify-center transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* ============================
          MODE 3: SPATIAL 3D TILT GRID
      ============================ */}
      {viewMode === "grid" && (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item, index) => {
              const isTall = item.aspectRatio === "portrait";
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.38 }}
                  className={isTall ? "sm:row-span-2 h-[420px] sm:h-[540px]" : "h-[300px] sm:h-[340px]"}
                >
                  <SpatialCard
                    intensity={8}
                    onClick={() => openLightbox(index)}
                    className="rounded-3xl cursor-pointer group overflow-hidden border border-white/10 hover:border-[#E8B882]/45 transition-colors"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#070908]/90 via-[#070908]/15 to-transparent" />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="text-[10px] tracking-[0.22em] uppercase px-3 py-1 rounded-full bg-[#070908]/65 backdrop-blur-md text-[#E8B882] border border-[#E8B882]/30">
                        {item.category}
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#070908]/60 backdrop-blur-md border border-white/20 text-[#eff5f0] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="absolute bottom-6 left-6 right-6 text-[#eff5f0]">
                      <h3 className="font-serif text-2xl font-normal mb-1">{item.title}</h3>
                      <p className="text-xs text-[#9BA39D] line-clamp-2 font-light">{item.caption}</p>
                    </div>
                  </SpatialCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* ============================
          FULLSCREEN CINEMATIC LIGHTBOX
      ============================ */}
      <AnimatePresence>
        {activeLightboxIndex !== null && currentItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[100] bg-[#050706]/96 backdrop-blur-2xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between text-[#eff5f0]">
              <div className="flex items-center space-x-3">
                <span className="text-[10px] tracking-[0.26em] uppercase px-3 py-1 rounded-full bg-[#E8B882]/15 text-[#E8B882] border border-[#E8B882]/30">
                  {currentItem.category}
                </span>
                <span className="text-xs text-[#9BA39D]">
                  {activeLightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="p-2.5 rounded-full spatial-pill hover:border-[#E8B882]/60 text-[#eff5f0] transition-colors"
                aria-label="Close fullscreen gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Stage */}
            <div className="relative flex-grow flex items-center justify-center my-4 overflow-hidden">
              <button
                type="button"
                onClick={prevImage}
                className="absolute left-2 sm:left-6 z-20 p-3 sm:p-4 rounded-full spatial-glass-strong hover:border-[#E8B882]/60 text-[#eff5f0] hover:text-[#E8B882] transition-all"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <motion.div
                key={currentItem.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="relative w-full h-full max-w-5xl max-h-[68vh]"
              >
                <Image
                  src={currentItem.image}
                  alt={currentItem.title}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={nextImage}
                className="absolute right-2 sm:right-6 z-20 p-3 sm:p-4 rounded-full spatial-glass-strong hover:border-[#E8B882]/60 text-[#eff5f0] hover:text-[#E8B882] transition-all"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Caption + Filmstrip */}
            <div className="space-y-4">
              <div className="text-center max-w-2xl mx-auto">
                <h4 className="font-serif text-2xl sm:text-3xl font-light text-[#eff5f0]">
                  {currentItem.title}
                </h4>
                <p className="text-xs sm:text-sm text-[#9BA39D] mt-1 font-light">
                  {currentItem.caption}
                </p>
              </div>

              <div className="flex items-center justify-center gap-2 overflow-x-auto py-1 no-scrollbar">
                {filteredItems.map((thumb, idx) => (
                  <button
                    key={thumb.id}
                    type="button"
                    onClick={() => setActiveLightboxIndex(idx)}
                    className={`relative w-14 h-10 rounded-lg overflow-hidden shrink-0 border transition-all ${
                      idx === activeLightboxIndex
                        ? "border-[#E8B882] scale-110 shadow-[0_0_16px_rgba(232,184,130,0.4)]"
                        : "border-white/15 opacity-50 hover:opacity-90"
                    }`}
                    aria-label={`View ${thumb.title}`}
                  >
                    <Image
                      src={thumb.image}
                      alt={thumb.title}
                      fill
                      sizes="60px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
