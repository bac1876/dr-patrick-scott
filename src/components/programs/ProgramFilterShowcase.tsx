"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Layers, Sparkles } from "lucide-react";
import type { ProgramCard } from "@/data/programs";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { ScrollParallaxImage, TiltSurface } from "@/components/SubpagePrimitives";

export type ProgramFilterKey =
  | "all"
  | "digital"
  | "live-online"
  | "in-person";

const FILTER_TABS: { key: ProgramFilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "digital", label: "Digital & Self-Paced" },
  { key: "live-online", label: "Live Online" },
  { key: "in-person", label: "In-Person & Masteries" },
];

const PRODUCT_MOCKUP_IDS = new Set([
  "chakra-clearing-meditation",
  "psychic-development-recording",
]);

function getProgramBucket(program: ProgramCard): Exclude<ProgramFilterKey, "all"> {
  if (
    program.id === "chakra-clearing-meditation" ||
    program.id === "psychic-development-recording"
  ) {
    return "digital";
  }
  if (
    program.id === "hoo-kuu" ||
    program.id === "integral-life-master-class"
  ) {
    return "live-online";
  }
  return "in-person";
}

export interface ProgramFilterShowcaseProps {
  programs: readonly ProgramCard[];
}

export function ProgramFilterShowcase({
  programs,
}: ProgramFilterShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ProgramFilterKey>("all");

  const counts = useMemo<Record<ProgramFilterKey, number>>(
    () => ({
      all: programs.length,
      digital: programs.filter((p) => getProgramBucket(p) === "digital").length,
      "live-online": programs.filter((p) => getProgramBucket(p) === "live-online")
        .length,
      "in-person": programs.filter((p) => getProgramBucket(p) === "in-person")
        .length,
    }),
    [programs]
  );

  const visiblePrograms = useMemo(() => {
    if (activeFilter === "all") return programs;
    return programs.filter((p) => getProgramBucket(p) === activeFilter);
  }, [programs, activeFilter]);

  return (
    <div>
      {/* Sliding Spring Filter Bar */}
      <div
        role="tablist"
        aria-label="Filter programs by format"
        className="mt-10 flex flex-wrap items-center gap-2.5 border-b border-[#18052B]/12 pb-8"
      >
        {FILTER_TABS.map((tab) => {
          const isSelected = activeFilter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(tab.key)}
              className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isSelected
                  ? "text-white"
                  : "border border-[#18052B]/14 bg-white text-[#4A3D5C] hover:border-[#18052B]/35 hover:text-[#18052B]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="program-filter-pill"
                  aria-hidden="true"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#18052B] shadow-[0_8px_24px_-12px_rgba(24,5,43,0.65)]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
              <span
                className={`relative z-10 text-xs tabular-nums transition-colors ${
                  isSelected ? "text-[#FFBC7D]" : "text-[#68587D]"
                }`}
              >
                {counts[tab.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filtered Editorial Showcase */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.32, ease: EASE_EXPO }}
          className="mt-12 divide-y divide-[#18052B]/12 sm:mt-16"
        >
          {visiblePrograms.map((program, index) => {
            const isReversed = index % 2 === 1;
            const isMockup = PRODUCT_MOCKUP_IDS.has(program.id);

            return (
              <article
                key={program.id}
                className="grid grid-cols-1 items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-16 lg:py-20"
              >
                {/* Visual Column with TiltSurface + ScrollParallaxImage Depth */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <TiltSurface
                    maxTilt={4}
                    lift={5}
                    glowColor={
                      isMockup
                        ? "rgba(255, 188, 125, 0.22)"
                        : "rgba(255, 188, 125, 0.16)"
                    }
                    className="rounded-[26px]"
                  >
                    {isMockup ? (
                      <div className="relative flex aspect-[16/11] items-center justify-center overflow-hidden rounded-[26px] border border-[#18052B]/10 bg-[#1E0930] p-8 shadow-[0_24px_60px_-32px_rgba(24,5,43,0.45)] sm:p-12">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-70"
                          style={{
                            background:
                              "radial-gradient(60% 60% at 50% 45%, rgba(157, 107, 255, 0.28) 0%, rgba(255, 188, 125, 0.1) 48%, transparent 74%)",
                          }}
                        />
                        <img
                          src={program.image}
                          alt={program.imageAlt}
                          className="relative z-10 max-h-full w-auto max-w-full object-contain drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)]"
                        />
                      </div>
                    ) : (
                      <ScrollParallaxImage
                        src={program.image}
                        alt={program.imageAlt}
                        speed={18}
                        className="aspect-[16/11] w-full rounded-[26px] bg-[#220C32] shadow-[0_24px_60px_-32px_rgba(24,5,43,0.38)]"
                      />
                    )}
                  </TiltSurface>
                </div>

                {/* Editorial Copy Column */}
                <div
                  className={`lg:col-span-6 ${
                    isReversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <h3 className="font-serif text-3xl font-medium tracking-[-0.01em] leading-[1.15] text-[#18052B] sm:text-4xl">
                    {program.title}
                  </h3>

                  <p className="mt-2.5 font-serif text-xl italic leading-snug text-[#68587D]">
                    {program.tagline}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-[#18052B]/10 py-3.5 text-sm">
                    <span className="inline-flex items-center gap-2 font-semibold text-[#18052B] tabular-nums">
                      <Sparkles
                        className="h-4 w-4 text-[#68587D]"
                        strokeWidth={1.5}
                      />
                      <span>{program.priceSummary}</span>
                    </span>
                    <span className="inline-flex items-center gap-2 text-[#4A3D5C]">
                      <Layers
                        className="h-4 w-4 text-[#68587D]"
                        strokeWidth={1.5}
                      />
                      <span>{program.format}</span>
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-[1.75] text-[#4A3D5C]">
                    {program.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={program.href}
                      className="group inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-3 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
                    >
                      <span>{program.ctaLabel}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </Link>

                    {program.storeUrl && (
                      <a
                        href={program.storeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-[#18052B]/20 bg-white px-5 py-3 text-sm font-semibold text-[#18052B] transition-colors hover:border-[#18052B] hover:bg-[#18052B] hover:text-white"
                      >
                        <span>Direct Store Checkout</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
