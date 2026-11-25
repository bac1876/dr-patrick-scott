"use client";

import React, { useState } from "react";
import Link from "next/link";
import CircularText from "@/components/reactbits/CircularText";

export type BrandSealVariant =
  | "nav"
  | "nav-mobile"
  | "hero"
  | "hero-mobile"
  | "footer"
  | "medallion"
  | "orbit"
  | "orbit-mobile"
  | "feature";

interface SealPreset {
  size: number;
  fontSize: number;
  fontWeight: number;
  innerSize: number;
  spinDuration: number;
  text: string;
  ringColor: string;
}

const SEAL_PRESETS: Record<BrandSealVariant, SealPreset> = {
  nav: {
    size: 92,
    fontSize: 7.4,
    fontWeight: 700,
    innerSize: 60,
    spinDuration: 26,
    text: "INTEGRAL LIFE SYSTEMS · HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.36)",
  },
  "nav-mobile": {
    size: 74,
    fontSize: 6.1,
    fontWeight: 700,
    innerSize: 48,
    spinDuration: 26,
    text: "INTEGRAL LIFE SYSTEMS · HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.36)",
  },
  hero: {
    size: 134,
    fontSize: 8.1,
    fontWeight: 600,
    innerSize: 84,
    spinDuration: 28,
    text: "INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.34)",
  },
  "hero-mobile": {
    size: 102,
    fontSize: 6.4,
    fontWeight: 600,
    innerSize: 62,
    spinDuration: 28,
    text: "INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.34)",
  },
  footer: {
    size: 142,
    fontSize: 8.4,
    fontWeight: 600,
    innerSize: 88,
    spinDuration: 28,
    text: "INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.3)",
  },
  medallion: {
    size: 128,
    fontSize: 7.8,
    fontWeight: 600,
    innerSize: 76,
    spinDuration: 26,
    text: "28TH GENERATION HUNA · INTEGRAL LIFE SYSTEMS · ",
    ringColor: "rgba(255, 188, 125, 0.3)",
  },
  orbit: {
    size: 144,
    fontSize: 8.4,
    fontWeight: 600,
    innerSize: 88,
    spinDuration: 30,
    text: "INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.34)",
  },
  "orbit-mobile": {
    size: 96,
    fontSize: 7.4,
    fontWeight: 700,
    innerSize: 60,
    spinDuration: 30,
    text: "INTEGRAL LIFE SYSTEMS · HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.34)",
  },
  feature: {
    size: 152,
    fontSize: 8.8,
    fontWeight: 600,
    innerSize: 94,
    spinDuration: 28,
    text: "INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · ",
    ringColor: "rgba(255, 188, 125, 0.34)",
  },
};

export interface BrandSealProps {
  variant?: BrandSealVariant;
  text?: string;
  draggable?: boolean;
  /** Optional href for the inner emblem when BrandSeal is not itself inside a Link */
  href?: string;
  /** Adds a subtle midnight halo behind the rotating letters for legibility over bright imagery */
  backdrop?: boolean;
  /** Adds a warm Hawaiian-gold aura around the seal */
  glow?: boolean;
  className?: string;
}

export function BrandSeal({
  variant = "footer",
  text,
  draggable = false,
  href,
  backdrop = true,
  glow = false,
  className = "",
}: BrandSealProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  const preset = SEAL_PRESETS[variant];
  const resolvedText = text ?? preset.text;

  const emblemBody = (
    <>
      {!logoFailed ? (
        <img
          src="/assets/brand/ILS-FINAL-LOGO-CIRCLE.png"
          alt="Integral Life Systems emblem"
          onError={() => setLogoFailed(true)}
          className="h-full w-full object-contain"
        />
      ) : (
        <span className="font-display text-xs font-bold text-[#FFBC7D]">
          ILS
        </span>
      )}
    </>
  );

  const innerStyle: React.CSSProperties = {
    width: preset.innerSize,
    height: preset.innerSize,
  };

  const innerClasses =
    "flex items-center justify-center overflow-hidden rounded-full border border-[#FFBC7D]/45 bg-[#220C32] p-0.5 transition-transform duration-300 group-hover:scale-105 hover:scale-105";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full ${
        backdrop
          ? "bg-[#18052B]/82 ring-1 ring-[#FFBC7D]/20 backdrop-blur-[2px]"
          : ""
      } ${
        glow ? "shadow-[0_0_34px_rgba(255,188,125,0.22)]" : ""
      } ${className}`}
    >
      <CircularText
        text={resolvedText}
        spinDuration={preset.spinDuration}
        onHover="slowDown"
        size={preset.size}
        fontSize={preset.fontSize}
        fontWeight={preset.fontWeight}
        color="#FFBC7D"
        ring
        ringColor={preset.ringColor}
        draggable={draggable}
        className="mx-0 shrink-0"
      >
        {href ? (
          <Link
            href={href}
            aria-label="Dr. Patrick Scott — Integral Life Systems Home"
            style={innerStyle}
            className={innerClasses}
          >
            {emblemBody}
          </Link>
        ) : (
          <span style={innerStyle} className={innerClasses}>
            {emblemBody}
          </span>
        )}
      </CircularText>
    </div>
  );
}
