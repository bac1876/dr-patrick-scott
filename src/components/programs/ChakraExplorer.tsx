"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import type { ChakraCenter } from "@/data/programs";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { TiltSurface } from "@/components/SubpagePrimitives";

export interface ChakraExplorerProps {
  chakras: readonly ChakraCenter[];
}

/**
 * Luminous jewel resonance spectrum tuned for deep midnight (#18052B) chamber glow
 */
const CHAKRA_RESONANCE_HEX: Record<number, string> = {
  1: "#d93848",
  2: "#e67e22",
  3: "#f2b705",
  4: "#2ecc71",
  5: "#22b8cf",
  6: "#6d4aff",
  7: "#c084fc",
};

function getResonanceColor(chakra: ChakraCenter): string {
  return CHAKRA_RESONANCE_HEX[chakra.number] ?? chakra.colorHex;
}

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "").trim();
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(255, 188, 125, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function ChakraExplorer({ chakras }: ChakraExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeChakra = chakras[activeIndex] ?? chakras[0];
  const activeColor = getResonanceColor(activeChakra);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? chakras.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === chakras.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-10">
      {/* Live Resonance Chamber Stage */}
      <div
        className="relative overflow-hidden rounded-[28px] border bg-[#1C072C] transition-colors duration-500"
        style={{
          borderColor: hexToRgba(activeColor, 0.42),
          boxShadow: `0 28px 80px -36px ${hexToRgba(activeColor, 0.45)}`,
        }}
      >
        {/* Crossfading Live Resonance Radial Aura */}
        <AnimatePresence mode="sync">
          <motion.div
            key={`aura-${activeChakra.number}`}
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.65,
              ease: EASE_EXPO,
            }}
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(62% 72% at 62% 44%, ${hexToRgba(
                activeColor,
                0.24
              )} 0%, ${hexToRgba(activeColor, 0.08)} 45%, transparent 74%), radial-gradient(40% 50% at 15% 80%, ${hexToRgba(
                activeColor,
                0.12
              )} 0%, transparent 70%)`,
            }}
          />
        </AnimatePresence>

        {/* Top Luminous Hairline Accent */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 z-10 h-px transition-all duration-500"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${hexToRgba(
              activeColor,
              0.9
            )} 50%, transparent 100%)`,
          }}
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Vertical Chakra Selector Rail with Sliding Spring Pill */}
          <div
            role="tablist"
            aria-label="Seven Chakras selector"
            className="border-b border-white/10 bg-[#18052B]/55 backdrop-blur-sm lg:col-span-4 lg:border-b-0 lg:border-r lg:border-white/10"
          >
            <div className="divide-y divide-white/8 p-2 sm:p-3">
              {chakras.map((chakra, index) => {
                const isActive = index === activeIndex;
                const chakraColor = getResonanceColor(chakra);
                return (
                  <button
                    key={chakra.number}
                    type="button"
                    role="tab"
                    id={`chakra-tab-${chakra.number}`}
                    aria-selected={isActive}
                    aria-controls={`chakra-panel-${chakra.number}`}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition-colors duration-200 sm:px-5 sm:py-4 ${
                      isActive
                        ? "text-white"
                        : "text-[#D8CEE6] hover:bg-white/[0.04] hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-chakra-pill"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.1 }
                            : { type: "spring", stiffness: 320, damping: 30 }
                        }
                        className="pointer-events-none absolute inset-0 rounded-2xl border bg-[#2E164B]/90"
                        style={{
                          borderColor: hexToRgba(chakraColor, 0.55),
                          boxShadow: `0 10px 30px -16px ${hexToRgba(
                            chakraColor,
                            0.65
                          )}`,
                        }}
                      />
                    )}

                    <span
                      className="relative z-10 flex h-4 w-4 shrink-0 items-center justify-center"
                      aria-hidden="true"
                    >
                      {isActive && !prefersReducedMotion && (
                        <motion.span
                          animate={{
                            scale: [1, 1.9, 1],
                            opacity: [0.65, 0, 0.65],
                          }}
                          transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="absolute inset-0 rounded-full"
                          style={{ backgroundColor: chakraColor }}
                        />
                      )}
                      <span
                        className="relative h-3 w-3 rounded-full transition-transform duration-300"
                        style={{
                          backgroundColor: chakraColor,
                          transform: isActive ? "scale(1.18)" : "scale(0.95)",
                          boxShadow: isActive
                            ? `0 0 12px ${hexToRgba(chakraColor, 0.85)}`
                            : "none",
                        }}
                      />
                    </span>

                    <span className="relative z-10 min-w-0 flex-1">
                      <span className="block font-serif text-lg font-medium leading-snug sm:text-xl">
                        {chakra.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#B5A6CA]">
                        {chakra.sanskrit} · {chakra.location}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Chakra Resonance Study */}
          <div className="p-7 sm:p-10 lg:col-span-8 lg:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChakra.number}
                id={`chakra-panel-${activeChakra.number}`}
                role="tabpanel"
                aria-labelledby={`chakra-tab-${activeChakra.number}`}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: 14, scale: 0.99 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -10, scale: 0.99 }
                }
                transition={{ duration: 0.38, ease: EASE_EXPO }}
                className="grid grid-cols-1 items-start gap-8 md:grid-cols-12"
              >
                {/* Illustration wrapped in TiltSurface + Pulsing Resonance Halo */}
                <div className="relative md:col-span-5">
                  {/* Pulsing Energy Ring Behind Illustration */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 flex items-center justify-center"
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              scale: [0.95, 1.04, 0.95],
                              opacity: [0.35, 0.7, 0.35],
                            }
                      }
                      transition={{
                        duration: 4.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-full w-full rounded-[28px] blur-2xl"
                      style={{
                        background: `radial-gradient(circle, ${hexToRgba(
                          activeColor,
                          0.45
                        )} 0%, transparent 68%)`,
                      }}
                    />
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              scale: [0.97, 1.03, 0.97],
                              opacity: [0.3, 0.65, 0.3],
                            }
                      }
                      transition={{
                        duration: 4.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.25,
                      }}
                      className="absolute inset-2 rounded-[22px] border"
                      style={{ borderColor: hexToRgba(activeColor, 0.45) }}
                    />
                  </div>

                  <TiltSurface
                    maxTilt={4.5}
                    lift={4}
                    glowColor={hexToRgba(activeColor, 0.26)}
                    className="relative z-10 rounded-2xl"
                  >
                    <div
                      className="overflow-hidden rounded-2xl border bg-[#140424] transition-colors duration-500"
                      style={{ borderColor: hexToRgba(activeColor, 0.5) }}
                    >
                      <img
                        src={activeChakra.image}
                        alt={`${activeChakra.name} (${activeChakra.sanskrit}) illustration`}
                        className="aspect-[4/5] w-full object-cover"
                      />
                    </div>
                  </TiltSurface>
                </div>

                {/* Editorial Details */}
                <div className="flex flex-col justify-between md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h3 className="font-serif text-3xl font-medium leading-[1.15] text-white sm:text-4xl">
                        {activeChakra.name}
                      </h3>
                      <span
                        className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-medium text-white transition-colors duration-500"
                        style={{
                          borderColor: hexToRgba(activeColor, 0.55),
                          backgroundColor: hexToRgba(activeColor, 0.14),
                        }}
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{
                            backgroundColor: activeColor,
                            boxShadow: `0 0 8px ${activeColor}`,
                          }}
                          aria-hidden="true"
                        />
                        <span>{activeChakra.sanskrit}</span>
                      </span>
                    </div>

                    <p className="mt-3 font-serif text-xl italic leading-relaxed text-[#FFBC7D]">
                      {activeChakra.theme}
                    </p>

                    <dl className="mt-7 divide-y divide-white/10 border-t border-white/10">
                      <div className="py-4">
                        <dt className="flex items-center gap-2 text-sm font-semibold text-white">
                          <Compass
                            className="h-4 w-4 transition-colors duration-300"
                            style={{ color: activeColor }}
                            strokeWidth={1.6}
                          />
                          <span>Anatomical Location</span>
                        </dt>
                        <dd className="mt-1.5 text-base leading-[1.65] text-[#D8CEE6]">
                          {activeChakra.location}
                        </dd>
                      </div>

                      <div className="py-4">
                        <dt className="flex items-center gap-2 text-sm font-semibold text-white">
                          <Sparkles
                            className="h-4 w-4 transition-colors duration-300"
                            style={{ color: activeColor }}
                            strokeWidth={1.6}
                          />
                          <span>What It Represents</span>
                        </dt>
                        <dd className="mt-1.5 text-base leading-[1.65] text-[#D8CEE6]">
                          {activeChakra.represents}
                        </dd>
                      </div>

                      <div className="py-4">
                        <dt className="flex items-center gap-2 text-sm font-semibold text-white">
                          <AlertCircle
                            className="h-4 w-4 transition-colors duration-300"
                            style={{ color: activeColor }}
                            strokeWidth={1.6}
                          />
                          <span>When Blocked or Imbalanced</span>
                        </dt>
                        <dd className="mt-1.5 text-base leading-[1.65] text-[#D8CEE6]">
                          {activeChakra.imbalancedAttributes}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Step Controls */}
                  <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="inline-flex items-center gap-2.5 text-sm text-[#B5A6CA] tabular-nums">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: activeColor,
                          boxShadow: `0 0 8px ${activeColor}`,
                        }}
                        aria-hidden="true"
                      />
                      <span>
                        Center {activeChakra.number} of {chakras.length}
                      </span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous chakra"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next chakra"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                      >
                        <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Complete Visual Atlas of All 7 Chakras */}
      <div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7">
          {chakras.map((chakra, index) => {
            const isActive = index === activeIndex;
            const chakraColor = getResonanceColor(chakra);
            return (
              <button
                key={chakra.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group text-left transition-all duration-300 ${
                  isActive
                    ? "-translate-y-1 opacity-100"
                    : "opacity-75 hover:-translate-y-0.5 hover:opacity-100"
                }`}
              >
                <div
                  className="overflow-hidden rounded-2xl border transition-all duration-300"
                  style={{
                    borderColor: isActive
                      ? chakraColor
                      : "rgba(255, 255, 255, 0.12)",
                    boxShadow: isActive
                      ? `0 14px 32px -14px ${hexToRgba(chakraColor, 0.65)}`
                      : "none",
                  }}
                >
                  <img
                    src={chakra.image}
                    alt={`${chakra.name} — ${chakra.sanskrit}`}
                    className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{
                      backgroundColor: chakraColor,
                      boxShadow: isActive
                        ? `0 0 8px ${chakraColor}`
                        : "none",
                    }}
                    aria-hidden="true"
                  />
                  <span
                    className={`truncate font-serif text-base font-medium transition-colors ${
                      isActive ? "text-[#FFBC7D]" : "text-white"
                    }`}
                  >
                    {chakra.sanskrit}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-xs text-[#B5A6CA]">
                  {chakra.location}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
