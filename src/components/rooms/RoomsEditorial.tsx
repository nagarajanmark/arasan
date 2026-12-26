"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BedDouble, Check, Eye, Maximize2, Users } from "lucide-react";
import { HOTEL_INFO, ROOMS } from "@/data/hotelData";
import "./rooms-mossline.css";

const HERO_HILLS_URL = "/images/kotagiri-hills-hero.jpg";
const VISTA_HILLS_URL = "/images/kotagiri-hills-vista.jpg";

const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const VISION_LINES = [
  ["From", "Ordinary", "Stays", "to"],
  ["Mist-Draped,"],
  ["Restful", "Sanctuaries"],
];

const ACCT_TEXT =
  "Our four room categories translate quiet Nilgiri hospitality into spacious, restorative retreats — from solo escapes to family suites and group dormitories overlooking Kotagiri.";
const ACCT_WORDS = ACCT_TEXT.split(" ");

const HOTSPOTS = [
  { left: "12%", top: "58%", label: "Premium Room", value: "₹2,500 / night" },
  { left: "33%", top: "41%", label: "Deluxe Room", value: "₹3,500 / night" },
  { left: "69%", top: "55%", label: "Arasan Suite", value: "₹4,500 / night" },
  { left: "83%", top: "44%", label: "Max Dormitory", value: "₹6,500 / night" },
];

const FEATURES = [
  "24/7 Geyser hot water across every room",
  "High-speed complimentary Nilgiri Wi-Fi",
  "Private balconies & hillside panoramas",
  "Peaceful courtyard garden & terrace",
  "Direct reservations & on-site parking",
];

const STATS = [
  { target: 1793, decimals: 0, comma: true, label: "Meters elevation" },
  { target: 4, decimals: 0, comma: false, label: "Room categories" },
  { target: 680, decimals: 0, comma: false, label: "Max sq.ft space" },
  { target: 24, decimals: 0, comma: false, label: "Hr hot water" },
];

function formatStat(val: number, decimals: number, comma: boolean) {
  if (decimals > 0) return val.toFixed(decimals);
  const rounded = Math.round(val);
  return comma ? rounded.toLocaleString("en-US") : String(rounded);
}

export default function RoomsEditorial() {
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);
  const [activeFeature, setActiveFeature] = useState<number | null>(null);
  const [selectedRoomIdx, setSelectedRoomIdx] = useState(0);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [statValues, setStatValues] = useState<number[]>(STATS.map(() => 0));

  const storyRef = useRef<HTMLElement>(null);
  const camRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const vistaImgRef = useRef<HTMLImageElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const fogRef = useRef<HTMLDivElement>(null);
  const l0Ref = useRef<HTMLDivElement>(null);
  const l1Ref = useRef<HTMLDivElement>(null);
  const l2Ref = useRef<HTMLDivElement>(null);
  const l3Ref = useRef<HTMLDivElement>(null);
  const l4Ref = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const visionChipRef = useRef<HTMLSpanElement>(null);
  const visionPRef = useRef<HTMLParagraphElement>(null);
  const visionWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const acctWordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hsRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const credRef = useRef<HTMLDivElement>(null);
  const cardGlassRef = useRef<HTMLDivElement>(null);
  const cardNumRef = useRef<HTMLElement>(null);
  const sparkPathRef = useRef<SVGPolylineElement>(null);
  const featRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const progBarRef = useRef<HTMLElement>(null);
  const solRef = useRef<HTMLElement>(null);
  const statsStartedRef = useRef(false);

  const activeRoom = ROOMS[selectedRoomIdx];
  const displayImage = activeRoom.gallery[galleryIdx] ?? activeRoom.image;

  const selectRoom = (i: number) => {
    setSelectedRoomIdx(i);
    setGalleryIdx(0);
  };

  useEffect(() => {
    const story = storyRef.current;
    if (!story) return;

    let disposed = false;

    let sparkLen = 0;
    if (sparkPathRef.current) {
      sparkLen = sparkPathRef.current.getTotalLength();
      sparkPathRef.current.style.strokeDasharray = `${sparkLen}`;
      sparkPathRef.current.style.strokeDashoffset = `${sparkLen}`;
    }

    let mx = 0;
    let my = 0;
    let sx = 0;
    let sy = 0;
    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const startStatsCount = () => {
      if (statsStartedRef.current) return;
      statsStartedRef.current = true;
      const start = performance.now();
      const dur = 1600;
      const tickStats = (now: number) => {
        if (disposed) return;
        const t = clamp((now - start) / dur);
        const e = ease(t);
        setStatValues(STATS.map((s) => s.target * e));
        if (t < 1) requestAnimationFrame(tickStats);
      };
      requestAnimationFrame(tickStats);
    };

    let sp = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (disposed) return;
      const dt = Math.min(64, Math.max(0, now - lastTime));
      lastTime = now;

      const rect = story.getBoundingClientRect();
      const maxScroll = Math.max(1, story.offsetHeight - window.innerHeight);
      const p = clamp(-rect.top / maxScroll);

      sp += (p - sp) * (1 - Math.pow(0.86, dt / 16.7));
      if (Math.abs(p - sp) < 0.0002) sp = p;

      sx += (mx - sx) * 0.06;
      sy += (my - sy) * 0.06;

      // Full-bleed 3D Camera parallax & subtle tilt across the Kotagiri hills
      if (camRef.current) {
        camRef.current.style.transform = `perspective(1200px) translate3d(${-sx * 22}px, ${-sy * 14}px, 0) rotateY(${sx * 2.2}deg) rotateX(${-sy * 1.4}deg)`;
      }

      // Cross-dissolve fly-in: wide Ooty/Kotagiri tea hills -> hillside retreat vista
      const flyIn = ease(seg(sp, 0.06, 0.36));
      const heroZoom = 1 + ease(seg(sp, 0, 0.38)) * 0.28;
      const vistaZoom = 1.16 - ease(seg(sp, 0.14, 0.72)) * 0.16;

      if (heroImgRef.current) {
        heroImgRef.current.style.transform = `scale(${heroZoom}) translate3d(0, ${flyIn * 28}px, 0)`;
        heroImgRef.current.style.opacity = `${1 - flyIn}`;
        heroImgRef.current.style.filter = `blur(${flyIn * 6}px)`;
        heroImgRef.current.style.visibility = flyIn >= 0.999 ? "hidden" : "visible";
      }

      if (vistaImgRef.current) {
        vistaImgRef.current.style.transform = `scale(${vistaZoom}) translate3d(${sx * -12}px, ${sy * -8}px, 0)`;
        vistaImgRef.current.style.opacity = `${flyIn}`;
        vistaImgRef.current.style.visibility = flyIn <= 0.001 ? "hidden" : "visible";
      }

      // Mid-flight mist cloud veil sweeping past the lens
      const veilIn = seg(sp, 0.1, 0.22);
      const veilOut = seg(sp, 0.24, 0.4);
      const veilOp = veilIn * (1 - veilOut) * 0.72;
      if (veilRef.current) {
        veilRef.current.style.opacity = `${veilOp}`;
        veilRef.current.style.visibility = veilOp <= 0.002 ? "hidden" : "visible";
        veilRef.current.style.transform = `scale(${1 + veilIn * 0.25}) translate3d(${(veilOut - veilIn) * 6}%, 0, 0)`;
      }

      // Hero L0 & L1
      const h = seg(sp, 0.02, 0.12);
      if (l0Ref.current) l0Ref.current.style.visibility = h >= 1 ? "hidden" : "visible";
      if (l1Ref.current) l1Ref.current.style.visibility = h >= 1 ? "hidden" : "visible";

      if (heroCopyRef.current) {
        heroCopyRef.current.style.transform = `translate3d(${-sx * 12}px, ${-h * 84 - sy * 6}px, 0) scale(${1 + h * 0.12})`;
        heroCopyRef.current.style.filter = `blur(${h * 14}px)`;
        heroCopyRef.current.style.opacity = `${1 - h}`;
      }
      if (hudRef.current) {
        hudRef.current.style.transform = `translate3d(${sx * 24}px, ${sy * 16 - h * 40}px, 0)`;
        hudRef.current.style.opacity = `${1 - seg(sp, 0.02, 0.09)}`;
      }
      const capOp = 1 - seg(sp, 0.01, 0.06);
      if (capRef.current) capRef.current.style.opacity = `${capOp}`;
      if (hintRef.current) hintRef.current.style.opacity = `${capOp}`;

      // Fog bank (L3 backdrop)
      const fg = ease(seg(sp, 0.38, 0.47));
      if (fogRef.current) {
        fogRef.current.style.visibility = fg <= 0.001 ? "hidden" : "visible";
        fogRef.current.style.opacity = `${fg}`;
        fogRef.current.style.transform = `translate3d(${(fg - 1) * 18 + sx * -10}vw, ${sy * -6}px, 0)`;
      }

      // Vision L2
      const vIn = seg(sp, 0.16, 0.27);
      const vOut = seg(sp, 0.34, 0.42);
      const vShow = vIn > 0 && vOut < 1;
      if (l2Ref.current) l2Ref.current.style.visibility = vShow ? "visible" : "hidden";
      if (vShow) {
        visionWordRefs.current.forEach((el, i) => {
          if (!el) return;
          const k = clamp(vIn * 1.6 - i * 0.08);
          el.style.transform = `translate3d(0, ${(1 - k) * 30 - vOut * 60}px, 0)`;
          el.style.filter = `blur(${(1 - k) * 12 + vOut * 14}px)`;
          el.style.opacity = `${k * (1 - vOut)}`;
        });
        const subOp = clamp(vIn * 2 - 0.6) * (1 - vOut);
        const subY = -vOut * 50;
        if (visionChipRef.current) {
          visionChipRef.current.style.opacity = `${subOp}`;
          visionChipRef.current.style.transform = `translate3d(0, ${subY}px, 0)`;
        }
        if (visionPRef.current) {
          visionPRef.current.style.opacity = `${subOp}`;
          visionPRef.current.style.transform = `translate3d(0, ${subY}px, 0)`;
        }
      }

      // Accounting & Hotspots L3
      const aIn = seg(sp, 0.45, 0.55);
      const aOut = seg(sp, 0.63, 0.68);
      const aShow = aIn > 0 && aOut < 1;
      if (l3Ref.current) l3Ref.current.style.visibility = aShow ? "visible" : "hidden";
      if (aShow) {
        const count = ACCT_WORDS.length;
        acctWordRefs.current.forEach((el, i) => {
          if (!el) return;
          const k = clamp(aIn * 2.2 - (i / count) * 1.2);
          el.style.opacity = `${(0.15 + 0.85 * k) * (1 - aOut)}`;
          el.style.filter = `blur(${(1 - k) * 6 + aOut * 10}px)`;
        });
        hsRefs.current.forEach((el, i) => {
          if (!el) return;
          const k = seg(sp, 0.49 + i * 0.02, 0.53 + i * 0.02);
          el.style.transform = `translate3d(${sx * -30}px, ${sy * -20}px, 0) scale(${k * (1 - aOut)})`;
        });
      }

      // Station L4
      const sIn = seg(sp, 0.72, 0.82);
      if (l4Ref.current) l4Ref.current.style.visibility = sIn <= 0.001 ? "hidden" : "visible";
      if (sIn > 0) {
        if (credRef.current) {
          credRef.current.style.opacity = `${sIn}`;
          credRef.current.style.transform = `translate3d(0, ${(1 - sIn) * 30}px, 0)`;
          credRef.current.style.filter = `blur(${(1 - sIn) * 8}px)`;
        }
        const cIn = ease(seg(sp, 0.74, 0.86));
        if (cardGlassRef.current) {
          cardGlassRef.current.style.opacity = `${cIn}`;
          cardGlassRef.current.style.transform = `perspective(900px) translate3d(${sx * -14}px, ${(1 - cIn) * 60 + sy * -10}px, 0) rotateY(${sx * 8}deg) rotateX(${-sy * 8}deg)`;
        }
        if (cardNumRef.current) {
          cardNumRef.current.textContent = String(Math.round(680 * seg(sp, 0.76, 0.9)));
        }
        if (sparkPathRef.current && sparkLen > 0) {
          sparkPathRef.current.style.strokeDashoffset = `${sparkLen * (1 - seg(sp, 0.77, 0.92))}`;
        }
        featRefs.current.forEach((el, i) => {
          if (!el) return;
          const k = ease(seg(sp, 0.76 + i * 0.025, 0.82 + i * 0.025));
          el.style.opacity = `${k}`;
          el.style.transform = `translateX(${(1 - k) * 40}px)`;
        });
      }

      if (progBarRef.current) {
        progBarRef.current.style.transform = `scaleX(${sp})`;
      }

      if (solRef.current && !statsStartedRef.current) {
        const sRect = solRef.current.getBoundingClientRect();
        if (sRect.top < window.innerHeight * 0.6) {
          startStatsCount();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const handleCardMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
  };

  const handleCardLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.transform = "";
  };

  let vWordCounter = 0;

  return (
    <div className="ml-root">
      {/* ─────────── Pinned 3D Ooty & Kotagiri Hills Scroll Story ─────────── */}
      <section id="story" ref={storyRef} className="ml-story">
        <div className="ml-stage">
          {/* 1. Full-Bleed Dual-Layer 3D Kotagiri / Ooty Hills Camera */}
          <div ref={camRef} className="ml-cam">
            <img
              ref={vistaImgRef}
              src={VISTA_HILLS_URL}
              alt="Kotagiri hillside retreat surrounded by tea estates"
              className="ml-hills-img ml-hills-vista"
            />
            <img
              ref={heroImgRef}
              src={HERO_HILLS_URL}
              alt="Misty Ooty and Kotagiri tea plantation hills in the Nilgiris"
              className="ml-hills-img ml-hills-hero"
            />
            <div className="ml-sky-scrim" />
            <div className="ml-mist" />
          </div>

          {/* 2. Mid-flight Cloud Veil */}
          <div ref={veilRef} className="ml-veil" />

          {/* 3. Procedural Fog Bank (for Beat 3 readability) */}
          <div ref={fogRef} className="ml-fog">
            <div className="ml-f0" />
            <div className="ml-f1" />
            <div className="ml-f2" />
          </div>

          {/* 4. Layer L0 — Hero Headline */}
          <div ref={l0Ref} className="ml-layer ml-l0">
            <div ref={heroCopyRef} className="ml-hero-copy">
              <span className="ml-chip">Kotagiri Sanctuaries</span>
              <h1>
                <span className="ml-line-mask">
                  <span>Rooms Above the Mist</span>
                </span>
              </h1>
            </div>
          </div>

          {/* 5. Layer L1 — Hero HUD, Caption & Scroll Hint */}
          <div ref={l1Ref} className="ml-layer ml-l1">
            <div ref={hudRef} className="ml-hud">
              <div className="ml-hud-cross" />
              <div className="ml-hud-frame" />
              <span className="ml-chip">Nilgiris Stay</span>
              <pre>{`LAT  11.4287° N\nLON  76.8776° E\nELEV 1793 M`}</pre>
            </div>

            <div ref={capRef} className="ml-caption">
              Boutique rooms &amp; suites.
              <br />
              Surrounded by tea slopes,
              <br />
              mist, and peaceful gardens.
            </div>

            <div ref={hintRef} className="ml-hint">
              <span className="ml-hint-circle">
                <i className="ml-hint-chev" />
              </span>
              <span>Scroll to explore</span>
            </div>
          </div>

          {/* 6. Layer L2 — Vision Statement */}
          <div ref={l2Ref} className="ml-layer ml-l2">
            <div className="ml-vision">
              <span ref={visionChipRef} className="ml-chip">
                Our philosophy
              </span>
              <h2>
                {VISION_LINES.map((line, li) => (
                  <React.Fragment key={li}>
                    {line.map((word) => {
                      const idx = vWordCounter++;
                      return (
                        <span
                          key={`${li}-${word}-${idx}`}
                          ref={(el) => {
                            visionWordRefs.current[idx] = el;
                          }}
                          className="ml-w"
                        >
                          {word}
                        </span>
                      );
                    })}
                    {li < VISION_LINES.length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h2>
              <p ref={visionPRef}>
                Four thoughtfully crafted room categories,
                <br />
                built for serene mountain living.
              </p>
            </div>
          </div>

          {/* 7. Layer L3 — Accounting Paragraph & Lime Hotspots */}
          <div ref={l3Ref} className="ml-layer ml-l3">
            <p className="ml-acct">
              {ACCT_WORDS.map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  ref={(el) => {
                    acctWordRefs.current[i] = el;
                  }}
                  className="ml-aw"
                >
                  {word}
                </span>
              ))}
            </p>

            {HOTSPOTS.map((hs, i) => {
              const isOn = activeHotspot === i;
              return (
                <button
                  key={hs.label}
                  type="button"
                  ref={(el) => {
                    hsRefs.current[i] = el;
                  }}
                  onClick={() => setActiveHotspot(isOn ? null : i)}
                  className={`ml-hotspot ${isOn ? "on" : ""}`}
                  style={{ left: hs.left, top: hs.top }}
                  aria-expanded={isOn}
                >
                  <span className="ml-hs-dot" />
                  <span className="ml-hs-label">
                    <span>{hs.label}</span>
                    <em>{hs.value}</em>
                  </span>
                </button>
              );
            })}
          </div>

          {/* 8. Layer L4 — Telemetry Card & Feature List */}
          <div ref={l4Ref} className="ml-layer ml-l4">
            <div ref={credRef} className="ml-cred">
              <span className="ml-cred-tag">✕ Arasan Kotagiri</span>
              <div>Four sanctuaries tailored for serene mountain rest</div>
            </div>

            <div ref={cardGlassRef} className="ml-card-glass">
              <h4>
                Maximum living
                <br />
                space
              </h4>
              <span className="ml-card-note">Kotagiri · 4 Categories</span>
              <div className="ml-card-num">
                <strong ref={cardNumRef}>0</strong>
                <span>sq.ft</span>
              </div>
              <span className="ml-card-pill">₹2,500+</span>
              <svg className="ml-spark" viewBox="0 0 220 70" fill="none">
                <polyline
                  ref={sparkPathRef}
                  points="0,60 30,55 60,57 90,44 120,46 150,30 180,24 214,10"
                  stroke="#c6f35c"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="90" cy="44" r="2.4" fill="#fff" />
                <circle cx="150" cy="30" r="2.4" fill="#fff" />
                <circle cx="214" cy="10" r="3.4" fill="#c6f35c" />
              </svg>
              <div className="ml-card-foot">PRM · DLX · STE · MAX</div>
            </div>

            <div className="ml-feats">
              {FEATURES.map((feat, i) => {
                const isOn = activeFeature === i;
                return (
                  <button
                    key={feat}
                    type="button"
                    ref={(el) => {
                      featRefs.current[i] = el;
                    }}
                    onClick={() => setActiveFeature(isOn ? null : i)}
                    className={`ml-feat-row ${isOn ? "on" : ""}`}
                  >
                    <span className="ml-feat-idx">0{i + 1}</span>
                    <span>{feat}</span>
                    <span className="ml-feat-arrow">→</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 9. Progress Bar */}
          <div className="ml-prog">
            <i ref={progBarRef} />
          </div>
        </div>
      </section>

      {/* ─────────── Solutions-Style White Rounded Panel ─────────── */}
      <section id="sol" ref={solRef} className="ml-sol">
        <div className="ml-sol-inner">
          <div className="ml-sol-head">
            <div>
              <span className="ml-chip">Our rooms &amp; suites</span>
              <h2>Spaces shaped by the Kotagiri hillside</h2>
            </div>
            <p>
              From cozy queen-sized retreats to expansive group dormitories, every room blends warm
              timber interiors, 24/7 hot water, and peaceful Nilgiri views.
            </p>
          </div>

          <div className="ml-cards">
            {ROOMS.map((room, i) => (
              <Link
                key={room.id}
                href={`/booking?room=${room.id}`}
                className={`ml-card ${selectedRoomIdx === i ? "is-selected" : ""}`}
                onPointerMove={handleCardMove}
                onPointerLeave={handleCardLeave}
                onMouseEnter={() => selectRoom(i)}
              >
                <div
                  className="ml-card-bg"
                  style={{ backgroundImage: `url(${room.image})` }}
                />
                <div className="ml-card-ov" />
                <div className="ml-card-top">
                  <span>[{room.size}]</span>
                  <span className="ml-card-go" aria-hidden="true">
                    →
                  </span>
                </div>
                <div className="ml-card-bot">
                  <h3>{room.name}</h3>
                  <div className="ml-card-meta">
                    <span>{room.formattedPrice} / night</span>
                    <span>·</span>
                    <span>{room.capacity.replace(" (Extra bed on request)", "")}</span>
                  </div>
                  <p>{room.tagline}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="ml-stats">
            {STATS.map((s, i) => (
              <div key={s.label} className="ml-stat">
                <div className="ml-stat-num">
                  {formatStat(statValues[i], s.decimals, s.comma)}
                </div>
                <div className="ml-stat-lbl">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="mt-20 pt-14 border-t border-[#e0e5e0]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div>
                <span className="ml-chip mb-3">Room Inspector</span>
                <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#10291a]">
                  Compare every sanctuary
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {ROOMS.map((room, i) => {
                  const isOn = i === selectedRoomIdx;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => selectRoom(i)}
                      className={`px-4 py-2 text-xs font-medium uppercase tracking-[0.1em] border rounded transition-colors cursor-pointer ${
                        isOn
                          ? "bg-[#10291a] text-white border-[#10291a]"
                          : "bg-[#f6f7f4] text-[#2c4434] border-[#dce2dc] hover:border-[#10291a]"
                      }`}
                    >
                      0{i + 1} · {room.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#dce2dc] rounded-xl overflow-hidden bg-[#f6f7f4]">
              <div className="lg:col-span-7 flex flex-col border-b lg:border-b-0 lg:border-r border-[#dce2dc]">
                <div className="relative aspect-[16/10] bg-[#e7ebe8] overflow-hidden">
                  <img
                    src={displayImage}
                    alt={activeRoom.name}
                    className="w-full h-full object-cover transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 ml-chip">
                    {activeRoom.size} · {activeRoom.formattedPrice}
                  </div>
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#dce2dc] border-t border-[#dce2dc] bg-white">
                  {activeRoom.gallery.map((imgUrl, gi) => (
                    <button
                      key={imgUrl}
                      type="button"
                      onClick={() => setGalleryIdx(gi)}
                      className={`relative aspect-[16/9] overflow-hidden cursor-pointer transition-opacity ${
                        galleryIdx === gi
                          ? "opacity-100 ring-2 ring-inset ring-[#10291a]"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={imgUrl}
                        alt={`${activeRoom.name} view ${gi + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white">
                <div className="space-y-5">
                  <div>
                    <span className="ml-mono text-[#4f8a12] block mb-1">
                      0{selectedRoomIdx + 1} / {activeRoom.view}
                    </span>
                    <h4 className="text-3xl font-medium tracking-[-0.03em] text-[#10291a]">
                      {activeRoom.name}
                    </h4>
                  </div>

                  <p className="text-sm leading-relaxed text-[#4a5a4f]">{activeRoom.description}</p>

                  <div className="grid grid-cols-2 border border-[#e0e5e0] divide-x divide-y divide-[#e0e5e0] text-xs rounded-lg overflow-hidden">
                    <div className="p-3">
                      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6a7a6f] mb-1">
                        <Maximize2 size={12} className="text-[#4f8a12]" /> Area
                      </span>
                      <span className="font-medium text-[#10291a]">{activeRoom.size}</span>
                    </div>
                    <div className="p-3">
                      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6a7a6f] mb-1">
                        <Users size={12} className="text-[#4f8a12]" /> Guests
                      </span>
                      <span className="font-medium text-[#10291a]">{activeRoom.capacity}</span>
                    </div>
                    <div className="p-3">
                      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6a7a6f] mb-1">
                        <BedDouble size={12} className="text-[#4f8a12]" /> Bed
                      </span>
                      <span className="font-medium text-[#10291a]">{activeRoom.bedType}</span>
                    </div>
                    <div className="p-3">
                      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[#6a7a6f] mb-1">
                        <Eye size={12} className="text-[#4f8a12]" /> View
                      </span>
                      <span className="font-medium text-[#10291a]">{activeRoom.view}</span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {activeRoom.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#2c4434]">
                        <Check size={14} className="text-[#4f8a12] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#e0e5e0] flex items-center justify-between gap-4">
                  <div>
                    <span className="ml-mono text-[#6a7a6f] block text-[10px]">
                      Check-in {HOTEL_INFO.checkInTime}
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                      <span className="text-2xl font-medium tracking-[-0.03em] text-[#10291a]">
                        {activeRoom.formattedPrice}
                      </span>
                      <span className="text-xs text-[#6a7a6f]">/ night</span>
                    </div>
                  </div>
                  <Link
                    href={`/booking?room=${activeRoom.id}`}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#10291a] hover:bg-[#2c4434] text-white text-xs font-medium uppercase tracking-[0.12em] transition-colors"
                  >
                    <span>Reserve Room</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-xl bg-[#f6f7f4] border border-[#dce2dc]">
              <div>
                <p className="text-sm font-medium text-[#10291a]">
                  Need help choosing for a family or trekking group?
                </p>
                <p className="text-xs text-[#4a5a4f] mt-1">
                  Speak directly with our Kotagiri front desk at {HOTEL_INFO.phones[0].number}.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#10291a] text-[#10291a] hover:bg-[#10291a] hover:text-white text-xs font-medium uppercase tracking-[0.12em] transition-colors shrink-0"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
