"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Check, Clock } from "lucide-react";
import type { CoachingOffering } from "@/data/work-with-me";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { TiltSurface } from "@/components/SubpagePrimitives";

export interface CoachingInteractiveSpreadProps {
  offerings: readonly CoachingOffering[];
}

export function CoachingInteractiveSpread({
  offerings,
}: CoachingInteractiveSpreadProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeOffering = offerings[activeIndex] ?? offerings[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev === offerings.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="mt-14 sm:mt-16">
      {/* 3-Pillar Interactive Selector Cards Wrapped in TiltSurface */}
      <div
        role="tablist"
        aria-label="Private coaching pathways"
        className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:gap-6"
      >
        {offerings.map((offering, index) => {
          const isActive = index === activeIndex;
          return (
            <TiltSurface
              key={offering.id}
              maxTilt={3.5}
              lift={4}
              glowColor={
                isActive
                  ? "rgba(255, 188, 125, 0.24)"
                  : "rgba(133, 61, 230, 0.09)"
              }
              className="rounded-[24px]"
            >
              <button
                type="button"
                role="tab"
                id={`coaching-tab-${offering.id}`}
                aria-selected={isActive}
                aria-controls={`coaching-panel-${offering.id}`}
                onClick={() => setActiveIndex(index)}
                className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] border p-7 text-left transition-all duration-300 sm:p-8 ${
                  isActive
                    ? "border-[#FFBC7D]/55 bg-[#18052B] text-white shadow-[0_24px_56px_-26px_rgba(24,5,43,0.58)]"
                    : "border-[#18052B]/12 bg-white text-[#18052B] hover:border-[#18052B]/28"
                }`}
              >
                {/* Sliding Spring Top 1px Gold Highlight Bar */}
                {isActive && (
                  <motion.span
                    layoutId="coaching-active-bar"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D] to-transparent"
                  />
                )}

                <div>
                  <h3 className="font-serif text-2xl font-medium leading-snug sm:text-[1.65rem]">
                    {offering.title}
                  </h3>
                  {offering.tagline && (
                    <p
                      className={`mt-2 font-serif text-base italic ${
                        isActive ? "text-[#FFBC7D]" : "text-[#68587D]"
                      }`}
                    >
                      {offering.tagline}
                    </p>
                  )}
                </div>

                <div
                  className={`mt-6 flex items-center justify-between gap-3 border-t pt-4 text-xs font-medium tabular-nums ${
                    isActive
                      ? "border-white/12 text-[#D8CEE6]"
                      : "border-[#18052B]/10 text-[#4A3D5C]"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Clock
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive ? "text-[#FFBC7D]" : "text-[#301A50]"
                      }`}
                      strokeWidth={1.5}
                    />
                    <span>{offering.duration}</span>
                  </span>

                  <span
                    className={`shrink-0 font-semibold ${
                      isActive ? "text-[#FFBC7D]" : "text-[#301A50]"
                    }`}
                  >
                    {isActive ? "Selected" : "Inspect"}
                  </span>
                </div>
              </button>
            </TiltSurface>
          );
        })}
      </div>

      {/* Expanded Spotlight Editorial Spread */}
      <div className="mt-14 border-t border-[#18052B]/12 pt-14">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeOffering.id}
            id={`coaching-panel-${activeOffering.id}`}
            role="tabpanel"
            aria-labelledby={`coaching-tab-${activeOffering.id}`}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.36, ease: EASE_EXPO }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
          >
            {/* Authentic Photography with TiltSurface */}
            <div className="lg:col-span-6">
              <TiltSurface
                maxTilt={4}
                lift={5}
                glowColor="rgba(255, 188, 125, 0.2)"
                className="rounded-[26px]"
              >
                <div className="overflow-hidden rounded-[26px] bg-[#220C32] shadow-[0_24px_60px_-30px_rgba(24,5,43,0.4)]">
                  <img
                    src={activeOffering.image}
                    alt={activeOffering.imageAlt}
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </TiltSurface>
            </div>

            {/* Editorial Details */}
            <div className="lg:col-span-6">
              <h3 className="font-serif text-3xl font-medium tracking-[-0.01em] leading-[1.15] text-[#18052B] sm:text-4xl">
                {activeOffering.title}
              </h3>

              {activeOffering.tagline && (
                <p className="mt-2 font-serif text-xl italic text-[#68587D] sm:text-2xl">
                  {activeOffering.tagline}
                </p>
              )}

              <p className="mt-4 inline-flex items-center gap-2 border-y border-[#18052B]/10 py-3 text-sm font-semibold text-[#18052B] tabular-nums">
                <Clock
                  className="h-4 w-4 text-[#301A50]"
                  strokeWidth={1.5}
                />
                <span>{activeOffering.duration}</span>
              </p>

              <p className="mt-6 text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                {activeOffering.description}
              </p>

              <ul className="mt-6 space-y-3">
                {activeOffering.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-base leading-relaxed text-[#4A3D5C]"
                  >
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#301A50]"
                      strokeWidth={1.75}
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-9 flex flex-wrap items-center gap-5">
                <Link
                  href={activeOffering.ctaHref}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#18052B] py-3 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50] sm:text-base"
                >
                  <span>{activeOffering.ctaLabel}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4A3D5C] underline transition-colors hover:text-[#18052B]"
                >
                  <span>
                    Next:{" "}
                    {
                      offerings[(activeIndex + 1) % offerings.length]
                        .title
                    }
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
