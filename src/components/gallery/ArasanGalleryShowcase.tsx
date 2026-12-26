"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Sparkles,
  Camera,
  Mountain,
  ArrowUpRight,
} from "lucide-react";
import { GALLERY_ITEMS, HOTEL_INFO } from "@/data/hotelData";

interface GalleryTheme {
  bgA: string;
  bgB: string;
  bgDeep: string;
  glow: string;
  ink: string;
  sub: string;
  esp: string;
  gold: string;
  burnt: string;
  tip: string;
  pale: string;
  sh: string;
  disc: string;
  keyInk: string;
  hexS: string;
}

const THEMES: Record<string, GalleryTheme> = {
  "gal-1": {
    bgA: "#EC8961",
    bgB: "#FBCDAA",
    bgDeep: "#CD5C34",
    glow: "#FFE2C8",
    ink: "#2A1A14",
    sub: "#5A3426",
    esp: "#3A1D0E",
    gold: "#F6A35C",
    burnt: "#C2461A",
    tip: "#FF8A3C",
    pale: "#FCE4D4",
    sh: "#78280E",
    disc: "#F4E9E2",
    keyInk: "#2A1A14",
    hexS: "#3A1D0E",
  },
  "gal-2": {
    bgA: "#D2A47A",
    bgB: "#F4DEC4",
    bgDeep: "#B07E52",
    glow: "#FFF0DE",
    ink: "#3B2416",
    sub: "#6A4630",
    esp: "#3B2416",
    gold: "#E8BE8C",
    burnt: "#7A4A2A",
    tip: "#C98A55",
    pale: "#FBEBDA",
    sh: "#5A3418",
    disc: "#F6ECE2",
    keyInk: "#3B2416",
    hexS: "#3B2416",
  },
  "gal-3": {
    bgA: "#9AA8BD",
    bgB: "#E2E8F1",
    bgDeep: "#6F7F99",
    glow: "#F2F6FB",
    ink: "#1E2A44",
    sub: "#3E4E6A",
    esp: "#1E2A44",
    gold: "#A9C3E6",
    burnt: "#5E7690",
    tip: "#7FA6D6",
    pale: "#EEF2F8",
    sh: "#1E2A44",
    disc: "#EAF0F7",
    keyInk: "#1E2A44",
    hexS: "#1E2A44",
  },
  "gal-4": {
    bgA: "#E99CB1",
    bgB: "#FBDDE6",
    bgDeep: "#CC6F8A",
    glow: "#FFF0F4",
    ink: "#4A1626",
    sub: "#7A3A4E",
    esp: "#4A1626",
    gold: "#F7A9BE",
    burnt: "#D0607A",
    tip: "#E57D98",
    pale: "#FDEAF0",
    sh: "#6E2238",
    disc: "#FBEFF3",
    keyInk: "#4A1626",
    hexS: "#4A1626",
  },
  "gal-5": {
    bgA: "#BFAF78",
    bgB: "#EFE6C6",
    bgDeep: "#9A8A50",
    glow: "#FBF6E2",
    ink: "#33300F",
    sub: "#57532A",
    esp: "#33300F",
    gold: "#D9D08A",
    burnt: "#5F6A2E",
    tip: "#A3B04E",
    pale: "#F8F3DE",
    sh: "#3D3510",
    disc: "#F3EEDB",
    keyInk: "#33300F",
    hexS: "#33300F",
  },
  "gal-6": {
    bgA: "#7DB4D6",
    bgB: "#DDEFF8",
    bgDeep: "#4C8DB8",
    glow: "#F0FAFF",
    ink: "#12304A",
    sub: "#2D5470",
    esp: "#12304A",
    gold: "#6FE0DE",
    burnt: "#1E6E74",
    tip: "#3CC1C0",
    pale: "#EAF6FC",
    sh: "#12304A",
    disc: "#E6F4FA",
    keyInk: "#12304A",
    hexS: "#12304A",
  },
  "gal-7": {
    bgA: "#E9705F",
    bgB: "#FCCBC0",
    bgDeep: "#C94A3C",
    glow: "#FFE4DC",
    ink: "#4A1410",
    sub: "#7A2C24",
    esp: "#4A1410",
    gold: "#FF9C88",
    burnt: "#B8322A",
    tip: "#FF6F5B",
    pale: "#FDE3DC",
    sh: "#7A1E14",
    disc: "#FAEAE6",
    keyInk: "#4A1410",
    hexS: "#4A1410",
  },
  "gal-8": {
    bgA: "#B5586B",
    bgB: "#EDB5C0",
    bgDeep: "#8E3446",
    glow: "#F8DDE3",
    ink: "#3A0E18",
    sub: "#5E2232",
    esp: "#3A0E18",
    gold: "#F3C3C8",
    burnt: "#6E1F2E",
    tip: "#D9707F",
    pale: "#F6DCE1",
    sh: "#4A0E1C",
    disc: "#F6E8EB",
    keyInk: "#3A0E18",
    hexS: "#3A0E18",
  },
  "gal-9": {
    bgA: "#2B352D",
    bgB: "#4C5E4F",
    bgDeep: "#182019",
    glow: "#68806C",
    ink: "#F1F0E6",
    sub: "#C2CCC4",
    esp: "#1B221C",
    gold: "#E8B882",
    burnt: "#E8B882",
    tip: "#E8B882",
    pale: "#F4E4CE",
    sh: "#000000",
    disc: "#E8ECE8",
    keyInk: "#1B221C",
    hexS: "#E8B882",
  },
  "gal-10": {
    bgA: "#AA97DD",
    bgB: "#E8DFF8",
    bgDeep: "#8670C4",
    glow: "#F6F1FF",
    ink: "#2A1E52",
    sub: "#4C3E7A",
    esp: "#2A1E52",
    gold: "#C9B8F2",
    burnt: "#6A4FB8",
    tip: "#9A80E0",
    pale: "#F1ECFC",
    sh: "#2A1E52",
    disc: "#F1ECFA",
    keyInk: "#2A1E52",
    hexS: "#2A1E52",
  },
  "gal-11": {
    bgA: "#22305E",
    bgB: "#3E5191",
    bgDeep: "#141D3E",
    glow: "#5468A8",
    ink: "#F4EFE2",
    sub: "#B9C0D8",
    esp: "#1D2C5A",
    gold: "#F4C430",
    burnt: "#F4C430",
    tip: "#F4C430",
    pale: "#F4D35E",
    sh: "#05091A",
    disc: "#E9ECF4",
    keyInk: "#1D2C5A",
    hexS: "#F4C430",
  },
  "gal-12": {
    bgA: "#8A9C8E",
    bgB: "#DAE3DC",
    bgDeep: "#5D7061",
    glow: "#EFF5F0",
    ink: "#1B261E",
    sub: "#3E4F42",
    esp: "#1B261E",
    gold: "#C5DBC9",
    burnt: "#3D5E45",
    tip: "#6E9E78",
    pale: "#EDF3EE",
    sh: "#1B261E",
    disc: "#EAF0EB",
    keyInk: "#1B261E",
    hexS: "#1B261E",
  },
};

/* Short 2-word giant background titles matching each item in GALLERY_ITEMS */
const GIANT_WORDS: Record<string, string> = {
  "gal-1": "Misty Ridge",
  "gal-2": "Arasan Suite",
  "gal-3": "Hill Terrace",
  "gal-4": "Deluxe Stay",
  "gal-5": "Lush Garden",
  "gal-6": "Twin Falls",
  "gal-7": "Warm Linen",
  "gal-8": "Teak Craft",
  "gal-9": "Shola Trail",
  "gal-10": "Group Stay",
  "gal-11": "Dusk Glow",
  "gal-12": "Tea Hills",
};

const STYLES = `
@property --ag-bgA{syntax:'<color>';inherits:true;initial-value:#EC8961}
@property --ag-bgB{syntax:'<color>';inherits:true;initial-value:#FBCDAA}
@property --ag-bgDeep{syntax:'<color>';inherits:true;initial-value:#CD5C34}
@property --ag-glow{syntax:'<color>';inherits:true;initial-value:#FFE2C8}
@property --ag-ink{syntax:'<color>';inherits:true;initial-value:#2A1A14}
@property --ag-sub{syntax:'<color>';inherits:true;initial-value:#5A3426}
@property --ag-esp{syntax:'<color>';inherits:true;initial-value:#3A1D0E}
@property --ag-gold{syntax:'<color>';inherits:true;initial-value:#F6A35C}
@property --ag-burnt{syntax:'<color>';inherits:true;initial-value:#C2461A}
@property --ag-tip{syntax:'<color>';inherits:true;initial-value:#FF8A3C}
@property --ag-pale{syntax:'<color>';inherits:true;initial-value:#FCE4D4}
@property --ag-sh{syntax:'<color>';inherits:true;initial-value:#78280E}
@property --ag-disc{syntax:'<color>';inherits:true;initial-value:#F4E9E2}
@property --ag-keyInk{syntax:'<color>';inherits:true;initial-value:#2A1A14}
@property --ag-hexS{syntax:'<color>';inherits:true;initial-value:#3A1D0E}

.arasan-gallery-stage {
  --u: min(calc(100vw / 1440), calc(100vh / 900));
  --tdur: 1.05s;
  --tease: cubic-bezier(.45, 0, .25, 1);
  transition:
    --ag-bgA var(--tdur) var(--tease),
    --ag-bgB var(--tdur) var(--tease),
    --ag-bgDeep var(--tdur) var(--tease),
    --ag-glow var(--tdur) var(--tease),
    --ag-ink var(--tdur) var(--tease),
    --ag-sub var(--tdur) var(--tease),
    --ag-esp var(--tdur) var(--tease),
    --ag-gold var(--tdur) var(--tease),
    --ag-burnt var(--tdur) var(--tease),
    --ag-tip var(--tdur) var(--tease),
    --ag-pale var(--tdur) var(--tease),
    --ag-sh var(--tdur) var(--tease),
    --ag-disc var(--tdur) var(--tease),
    --ag-keyInk var(--tdur) var(--tease),
    --ag-hexS var(--tdur) var(--tease);
  position: relative;
  width: 100%;
  min-height: 100svh;
  height: 100svh;
  overflow: hidden;
  color: var(--ag-ink);
  font-family: var(--font-roboto), "Roboto", system-ui, sans-serif;
  background:
    radial-gradient(60% 38% at 50% 0%, color-mix(in srgb, var(--ag-bgDeep) 28%, transparent), transparent 70%),
    radial-gradient(75% 24% at 50% 58%, color-mix(in srgb, var(--ag-glow) 55%, transparent), transparent 75%),
    linear-gradient(
      180deg,
      var(--ag-bgA) 0%,
      color-mix(in oklab, var(--ag-bgA) 88%, var(--ag-bgB)) 22%,
      color-mix(in oklab, var(--ag-bgA) 60%, var(--ag-bgB)) 40%,
      color-mix(in oklab, var(--ag-bgA) 18%, var(--ag-bgB)) 52%,
      var(--ag-bgB) 58%,
      color-mix(in oklab, var(--ag-bgA) 35%, var(--ag-bgB)) 68%,
      color-mix(in oklab, var(--ag-bgA) 75%, var(--ag-bgB)) 82%,
      color-mix(in oklab, var(--ag-bgA) 92%, var(--ag-bgDeep)) 100%
    );
}

.ag-hex {
  position: relative;
  display: inline-grid;
  place-items: center;
  flex: none;
  color: var(--ag-keyInk);
}
.ag-hex > svg.ag-hx {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  filter: drop-shadow(0 calc(2.5 * var(--u)) 0 color-mix(in srgb, var(--ag-tip) 55%, transparent));
}
.ag-hex > *:not(svg.ag-hx) {
  position: relative;
  z-index: 1;
}

.ag-tl {
  position: absolute;
  left: calc(55 * var(--u));
  top: max(92px, calc(108 * var(--u)));
  z-index: 4;
}
.ag-tr {
  position: absolute;
  right: calc(52 * var(--u));
  top: max(92px, calc(104 * var(--u)));
  z-index: 4;
}
.ag-bl {
  position: absolute;
  left: calc(56 * var(--u));
  bottom: calc(56 * var(--u));
  z-index: 4;
}
.ag-bc {
  position: absolute;
  left: 50%;
  bottom: calc(38 * var(--u));
  transform: translateX(-50%);
  z-index: 4;
}
.ag-br {
  position: absolute;
  right: calc(52 * var(--u));
  bottom: calc(40 * var(--u));
  z-index: 4;
}

.ag-acct {
  display: flex;
  align-items: center;
  gap: calc(16 * var(--u));
}
.ag-acct .ag-hex {
  width: calc(68 * var(--u));
  height: calc(76 * var(--u));
}
.ag-acct-img {
  width: calc(38 * var(--u));
  height: calc(38 * var(--u));
  border-radius: 50%;
  object-fit: cover;
}
.ag-lbl {
  font-size: calc(15 * var(--u));
  font-weight: 600;
  line-height: 1.1;
  opacity: 0.85;
}
.ag-num {
  font-size: calc(22 * var(--u));
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: 1.15;
}
.ag-badge-pill {
  align-self: flex-start;
  margin-top: calc(10 * var(--u));
  background: var(--ag-esp);
  color: var(--ag-gold);
  font-weight: 800;
  font-size: calc(12.5 * var(--u));
  letter-spacing: 0.1em;
  padding: calc(5 * var(--u)) calc(12 * var(--u));
  border-radius: calc(9 * var(--u));
  box-shadow: 0 calc(2.5 * var(--u)) 0 color-mix(in srgb, var(--ag-tip) 60%, transparent);
  text-transform: uppercase;
}

.ag-prod {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.ag-cat {
  font-size: calc(34 * var(--u));
  font-weight: 900;
  letter-spacing: 0.02em;
  color: var(--ag-pale);
  line-height: 1;
}
.ag-plist {
  margin-top: calc(22 * var(--u));
  display: flex;
  flex-direction: column;
  gap: calc(8 * var(--u));
  width: calc(265 * var(--u));
}
.ag-row {
  display: flex;
  align-items: center;
  gap: calc(13 * var(--u));
}
.ag-row.f {
  padding-left: calc(36 * var(--u));
}
.ag-row .ag-hex {
  width: calc(52 * var(--u));
  height: calc(58 * var(--u));
}
.ag-row.head .ag-hex {
  width: calc(60 * var(--u));
  height: calc(66 * var(--u));
}
.ag-row.head .ag-hex b {
  font-size: calc(18 * var(--u));
  font-weight: 800;
}
.ag-row .t {
  font-size: calc(16 * var(--u));
  font-weight: 700;
  letter-spacing: -0.01em;
  line-height: 1.15;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: calc(185 * var(--u));
}
.ag-row.head .t {
  font-size: calc(19 * var(--u));
  font-weight: 700;
}
.ag-row .s {
  font-size: calc(11 * var(--u));
  font-weight: 700;
  letter-spacing: 0.16em;
  color: var(--ag-sub);
  margin-top: calc(2 * var(--u));
  text-transform: uppercase;
  white-space: nowrap;
}

.ag-giant {
  position: absolute;
  left: 50%;
  top: 43%;
  transform: translate(-50%, -50%);
  font-weight: 900;
  font-size: clamp(64px, calc(168 * var(--u)), 220px);
  letter-spacing: -0.045em;
  line-height: 0.95;
  color: rgba(255, 255, 255, 0.92);
  white-space: nowrap;
  display: flex;
  gap: 0.28em;
  z-index: 1;
  pointer-events: none;
  user-select: none;
}
.ag-giant .w {
  display: inline-flex;
  overflow: hidden;
  padding: 0 0.02em 0.08em;
}

.ag-card-wrap {
  position: absolute;
  left: 50%;
  top: 45%;
  width: min(72vw, calc(600 * var(--u)));
  aspect-ratio: 16 / 10;
  transform: translate(-50%, -50%);
  z-index: 2;
  perspective: 1400px;
}
.ag-card-float {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: calc(24 * var(--u));
  overflow: hidden;
  border: calc(4 * var(--u)) solid rgba(255, 255, 255, 0.88);
  box-shadow: 0 calc(28 * var(--u)) calc(64 * var(--u)) calc(-14 * var(--u)) color-mix(in srgb, var(--ag-sh) 42%, transparent);
  background: var(--ag-esp);
  transition: transform 0.18s ease-out;
}
.ag-shadow {
  position: absolute;
  left: 50%;
  top: 66.5%;
  width: min(68vw, calc(540 * var(--u)));
  height: calc(36 * var(--u));
  transform: translate(-50%, -50%);
  border-radius: 50%;
  background: radial-gradient(closest-side, color-mix(in srgb, var(--ag-sh) 36%, transparent), transparent);
  z-index: 1;
  filter: blur(6px);
  pointer-events: none;
}

.ag-sel {
  position: absolute;
  left: 50%;
  top: 76%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: calc(20 * var(--u));
  z-index: 5;
}
.ag-arrow {
  width: calc(40 * var(--u));
  height: calc(40 * var(--u));
  border-radius: 50%;
  background: #fff;
  color: var(--ag-keyInk);
  display: grid;
  place-items: center;
  box-shadow: 0 4px 14px color-mix(in srgb, var(--ag-sh) 18%, transparent);
  transition: transform 0.3s cubic-bezier(.34, 1.56, .64, 1);
  cursor: pointer;
}
.ag-arrow:hover {
  transform: scale(1.1);
}
.ag-rail {
  display: flex;
  align-items: center;
  gap: calc(14 * var(--u));
  padding: calc(18 * var(--u)) calc(14 * var(--u)) calc(22 * var(--u));
  max-width: min(76vw, calc(760 * var(--u)));
  overflow-x: auto;
  scrollbar-width: none;
}
.ag-rail::-webkit-scrollbar {
  display: none;
}
.ag-th {
  position: relative;
  width: calc(64 * var(--u));
  height: calc(64 * var(--u));
  border-radius: 50%;
  flex: none;
  cursor: pointer;
  transition: transform 0.5s cubic-bezier(.22, 1, .36, 1);
}
.ag-th .disc {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: var(--ag-disc);
  border: calc(4 * var(--u)) solid #fff;
  box-shadow: 0 6px 16px color-mix(in srgb, var(--ag-sh) 18%, transparent);
  overflow: hidden;
  transition: transform 0.35s ease;
}
.ag-th img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.ag-th:hover .disc {
  transform: scale(1.08);
}
.ag-th.on {
  transform: translateY(calc(-16 * var(--u))) scale(1.14);
}
.ag-th.on .disc {
  border-color: #fff;
  box-shadow: 0 12px 26px color-mix(in srgb, var(--ag-sh) 28%, transparent);
}
.ag-th .dot {
  position: absolute;
  left: 50%;
  bottom: calc(-18 * var(--u));
  transform: translateX(-50%);
  width: calc(20 * var(--u));
  height: calc(20 * var(--u));
  border-radius: 50%;
  background: var(--ag-esp);
  border: calc(3 * var(--u)) solid #fff;
  display: grid;
  place-items: center;
}
.ag-th .dot i {
  width: calc(7 * var(--u));
  height: calc(7 * var(--u));
  border-radius: 50%;
  background: var(--ag-gold);
}

.ag-desc {
  max-width: calc(330 * var(--u));
  font-size: calc(15 * var(--u));
  line-height: 1.45;
  font-weight: 500;
  color: var(--ag-ink);
}

.ag-bar-wrap {
  display: flex;
  align-items: center;
  gap: calc(12 * var(--u));
}
.ag-bar {
  position: relative;
  width: calc(210 * var(--u));
  height: calc(34 * var(--u));
  border-radius: 999px;
  background: #fff;
  padding: 3px;
  box-shadow: 0 3px 12px color-mix(in srgb, var(--ag-sh) 14%, transparent);
}
.ag-bar-fill {
  position: relative;
  height: 100%;
  border-radius: 999px;
  background: var(--ag-esp);
  overflow: hidden;
  transition: width 0.65s cubic-bezier(.22, 1, .36, 1);
}
.ag-bar-fill::after {
  content: "";
  position: absolute;
  right: 0;
  top: 0;
  bottom: 0;
  width: 14px;
  background: var(--ag-tip);
}
.ag-bar-text {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #fff;
  mix-blend-mode: difference;
}

.ag-acts {
  display: flex;
  align-items: center;
  gap: calc(20 * var(--u));
}
.ag-act {
  display: inline-flex;
  align-items: center;
  gap: calc(10 * var(--u));
  font-weight: 600;
  font-size: calc(15 * var(--u));
  letter-spacing: -0.01em;
  white-space: nowrap;
  text-decoration: none;
  color: var(--ag-ink);
}
.ag-key {
  width: calc(36 * var(--u));
  height: calc(36 * var(--u));
  border-radius: 50%;
  background: #fff;
  color: var(--ag-keyInk);
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: calc(14 * var(--u));
  box-shadow: 0 3px 10px color-mix(in srgb, var(--ag-sh) 16%, transparent);
  transition: transform 0.3s cubic-bezier(.34, 1.56, .64, 1);
}
.ag-act:hover .ag-key {
  transform: scale(1.12);
}

@media (max-width: 900px) {
  .arasan-gallery-stage {
    --u: min(calc(100vw / 430), calc(100svh / 860));
    height: auto;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
    padding: 96px 20px 36px;
    gap: 18px;
    overflow-x: hidden;
  }
  .ag-tl, .ag-tr, .ag-bl, .ag-bc, .ag-br, .ag-sel, .ag-shadow {
    position: relative;
    left: auto;
    right: auto;
    top: auto;
    bottom: auto;
    transform: none;
  }
  .ag-tr {
    align-items: flex-start;
  }
  .ag-plist {
    width: 100%;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .ag-row.head {
    grid-column: 1 / -1;
  }
  .ag-row.f {
    padding-left: 0;
  }
  .ag-giant {
    position: relative;
    left: auto;
    top: auto;
    transform: none;
    justify-content: center;
    font-size: clamp(38px, 11vw, 60px);
    margin: 4px 0 -20px;
  }
  .ag-card-wrap {
    position: relative;
    left: auto;
    top: auto;
    transform: none;
    width: 100%;
    border-radius: 18px;
  }
  .ag-shadow {
    display: none;
  }
  .ag-sel {
    justify-content: center;
    gap: 8px;
  }
  .ag-rail {
    max-width: 72vw;
    gap: 10px;
  }
  .ag-th {
    width: 48px;
    height: 48px;
  }
  .ag-desc {
    max-width: 100%;
    font-size: 14px;
    text-align: center;
  }
  .ag-bc {
    display: flex;
    justify-content: center;
  }
  .ag-acts {
    justify-content: space-between;
    width: 100%;
  }
}
`;

export default function ArasanGalleryShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const wheelLockRef = useRef(0);

  const total = GALLERY_ITEMS.length;
  const item = GALLERY_ITEMS[activeIndex];
  const theme = THEMES[item.id] ?? THEMES["gal-1"];
  const giantLabel = GIANT_WORDS[item.id] ?? item.category;
  const words = giantLabel.split(" ");

  const go = useCallback(
    (next: number, manual = true) => {
      if (manual) setAutoPlay(false);
      setActiveIndex(((next % total) + total) % total);
    },
    [total],
  );

  // Gentle autoplay until user interacts
  useEffect(() => {
    if (!autoPlay) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4500);
    return () => window.clearInterval(id);
  }, [autoPlay, total]);

  // Center active thumbnail in rail
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const activeBtn = rail.querySelector<HTMLElement>("[data-active='true']");
    if (!activeBtn) return;
    const left = activeBtn.offsetLeft - rail.clientWidth / 2 + activeBtn.clientWidth / 2;
    rail.scrollTo({ left, behavior: "smooth" });
  }, [activeIndex]);

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(activeIndex + 1);
      else if (e.key === "ArrowLeft") go(activeIndex - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, go]);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (window.innerWidth <= 900) return;
    const now = performance.now();
    if (now - wheelLockRef.current < 750) return;
    const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(delta) < 12) return;
    wheelLockRef.current = now;
    go(activeIndex + (delta > 0 ? 1 : -1));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || window.innerWidth <= 900) return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    setTilt({ rx: -ny * 6, ry: nx * 8 });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 45) go(activeIndex + (dx < 0 ? 1 : -1));
  };

  const themeVars = {
    "--ag-bgA": theme.bgA,
    "--ag-bgB": theme.bgB,
    "--ag-bgDeep": theme.bgDeep,
    "--ag-glow": theme.glow,
    "--ag-ink": theme.ink,
    "--ag-sub": theme.sub,
    "--ag-esp": theme.esp,
    "--ag-gold": theme.gold,
    "--ag-burnt": theme.burnt,
    "--ag-tip": theme.tip,
    "--ag-pale": theme.pale,
    "--ag-sh": theme.sh,
    "--ag-disc": theme.disc,
    "--ag-keyInk": theme.keyInk,
    "--ag-hexS": theme.hexS,
  } as React.CSSProperties;

  const progressPct = ((activeIndex + 1) / total) * 100;

  return (
    <div
      ref={stageRef}
      className="arasan-gallery-stage"
      style={themeVars}
      onWheel={handleWheel}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <style>{STYLES}</style>

      {/* Reusable Hexagon Symbol */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="agHex" viewBox="0 0 100 112">
            <path
              d="M50 5 L93 30 L93 82 L50 107 L7 82 L7 30 Z"
              fill="#fff"
              stroke="var(--ag-hexS)"
              strokeWidth="8"
              strokeLinejoin="round"
            />
          </symbol>
        </defs>
      </svg>

      {/* Top-Left Elevation Badge */}
      <div className="ag-acct ag-tl">
        <span className="ag-hex">
          <svg className="ag-hx" aria-hidden="true">
            <use href="#agHex" />
          </svg>
          <img
            src={item.image}
            alt={item.title}
            className="ag-acct-img"
          />
        </span>
        <div>
          <div className="ag-lbl">Elevation</div>
          <div className="ag-num">1,793 m</div>
        </div>
        <span className="ag-badge-pill">Nilgiris</span>
      </div>

      {/* Top-Right Photo Info Stack */}
      <div className="ag-prod ag-tr">
        <div className="ag-cat">GALLERY</div>
        <div className="ag-plist">
          <div className="ag-row head">
            <span className="ag-hex">
              <svg className="ag-hx" aria-hidden="true">
                <use href="#agHex" />
              </svg>
              <b>{String(activeIndex + 1).padStart(2, "0")}</b>
            </span>
            <div>
              <div className="t" title={item.title}>
                {item.title}
              </div>
              <div className="s">{item.category}</div>
            </div>
          </div>
          <div className="ag-row f">
            <span className="ag-hex">
              <svg className="ag-hx" aria-hidden="true">
                <use href="#agHex" />
              </svg>
              <MapPin size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="t">{HOTEL_INFO.address.city}</div>
              <div className="s">The Nilgiris</div>
            </div>
          </div>
          <div className="ag-row f">
            <span className="ag-hex">
              <svg className="ag-hx" aria-hidden="true">
                <use href="#agHex" />
              </svg>
              <Mountain size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="t">12°C – 24°C</div>
              <div className="s">Climate</div>
            </div>
          </div>
          <div className="ag-row f">
            <span className="ag-hex">
              <svg className="ag-hx" aria-hidden="true">
                <use href="#agHex" />
              </svg>
              <Camera size={18} strokeWidth={1.8} />
            </span>
            <div>
              <div className="t">{HOTEL_INFO.name}</div>
              <div className="s">Archive</div>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Masked Background Typography */}
      <div className="ag-giant" aria-label={giantLabel}>
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            style={{ display: "inline-flex", gap: "0.28em" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {words.map((word, wi) => (
              <span className="w" key={`${item.id}-${wi}`}>
                {Array.from(word).map((ch, ci) => (
                  <motion.span
                    key={`${item.id}-${wi}-${ci}`}
                    style={{ display: "inline-block" }}
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-105%" }}
                    transition={{
                      duration: 0.6,
                      delay: (wi * 5 + ci) * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Soft Ground Shadow */}
      <div className="ag-shadow" aria-hidden="true" />

      {/* Center Floating Hero Photo Card */}
      <div className="ag-card-wrap">
        <div
          className="ag-card-float"
          style={{
            transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={item.id}
              src={item.image}
              alt={item.title}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              initial={{ opacity: 0, scale: 1.06, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.96, x: -40 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Pill Thumbnail Selector Rail */}
      <div className="ag-sel" role="group" aria-label="Gallery photos">
        <button
          type="button"
          className="ag-arrow"
          aria-label="Previous photo"
          onClick={() => go(activeIndex - 1)}
        >
          <ChevronLeft size={20} strokeWidth={2.6} />
        </button>

        <div className="ag-rail" ref={railRef}>
          {GALLERY_ITEMS.map((g, idx) => {
            const isOn = idx === activeIndex;
            return (
              <button
                key={g.id}
                type="button"
                data-active={isOn}
                className={`ag-th${isOn ? " on" : ""}`}
                aria-label={`View ${g.title}`}
                aria-pressed={isOn}
                onClick={() => go(idx)}
              >
                <span className="disc">
                  <img src={g.image} alt="" loading="lazy" />
                </span>
                {isOn && (
                  <span className="dot" aria-hidden="true">
                    <i />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          className="ag-arrow"
          aria-label="Next photo"
          onClick={() => go(activeIndex + 1)}
        >
          <ChevronRight size={20} strokeWidth={2.6} />
        </button>
      </div>

      {/* Bottom-Left Caption */}
      <div className="ag-desc ag-bl">
        <AnimatePresence mode="wait">
          <motion.p
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
          >
            {item.caption}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom-Center Progress Bar */}
      <div className="ag-bc">
        <div className="ag-bar-wrap">
          <Sparkles size={16} strokeWidth={2} />
          <div className="ag-bar">
            <div className="ag-bar-fill" style={{ width: `${progressPct}%` }} />
            <span className="ag-bar-text">
              {String(activeIndex + 1).padStart(2, "0")} / {total}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-Right Quick Navigation Actions */}
      <div className="ag-acts ag-br">
        <Link href="/#rooms" className="ag-act">
          <span className="ag-key">R</span>
          <span>Rooms</span>
        </Link>
        <Link href="/contact" className="ag-act">
          <span className="ag-key">C</span>
          <span>Contact</span>
        </Link>
        <Link href="/booking" className="ag-act">
          <span className="ag-key">
            <ArrowUpRight size={16} strokeWidth={2.4} />
          </span>
          <span>Reserve</span>
        </Link>
      </div>
    </div>
  );
}
