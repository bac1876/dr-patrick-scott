"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Info,
} from "lucide-react";
import type { HunaLevel } from "@/data/programs";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { ScrollParallaxImage, TiltSurface } from "@/components/SubpagePrimitives";

export interface HunaLevelTabsProps {
  levels: readonly HunaLevel[];
}

const LEVEL_FOCUS_SUMMARY: Record<number, string> = {
  1: "Personal Healing & Foundation",
  2: "Working With Others & Awaiku",
  3: "Environments, Communities & Pule",
};

export function HunaLevelTabs({ levels }: HunaLevelTabsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeLevel = levels[activeIndex] ?? levels[0];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? levels.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === levels.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="mt-12 sm:mt-16">
      {/* Sliding Spring Tab Selector for Level 1 · Level 2 · Level 3 */}
      <div
        role="tablist"
        aria-label="Huna Training Levels"
        className="flex flex-wrap items-center gap-3 border-b border-[#18052B]/12 pb-8"
      >
        {levels.map((level, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={level.level}
              type="button"
              role="tab"
              id={`huna-tab-${level.level}`}
              aria-selected={isActive}
              aria-controls={`huna-panel-${level.level}`}
              onClick={() => setActiveIndex(index)}
              className={`relative inline-flex flex-col items-start rounded-2xl px-6 py-3.5 text-left transition-colors duration-200 sm:flex-row sm:items-center sm:gap-3 ${
                isActive
                  ? "text-white"
                  : "border border-[#18052B]/14 bg-white text-[#18052B] hover:border-[#18052B]/35"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="huna-level-pill"
                  aria-hidden="true"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 360, damping: 32 }
                  }
                  className="pointer-events-none absolute inset-0 rounded-2xl bg-[#18052B] shadow-[0_14px_34px_-16px_rgba(24,5,43,0.65)]"
                />
              )}
              <span className="relative z-10 font-serif text-xl font-medium">
                {level.title}
              </span>
              <span
                className={`relative z-10 text-xs transition-colors ${
                  isActive ? "text-[#FFBC7D]" : "text-[#68587D]"
                }`}
              >
                {LEVEL_FOCUS_SUMMARY[level.level] ?? level.schedule}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Level Detailed Crossfading Stage */}
      <div className="pt-12 sm:pt-14">
        <AnimatePresence mode="wait">
          <motion.article
            key={activeLevel.level}
            id={`huna-panel-${activeLevel.level}`}
            role="tabpanel"
            aria-labelledby={`huna-tab-${activeLevel.level}`}
            initial={
              prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
            }
            transition={{ duration: 0.34, ease: EASE_EXPO }}
            className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16"
          >
            {/* Left: Photography + Pricing / Format Summary */}
            <div className="lg:col-span-5">
              <TiltSurface
                maxTilt={4}
                lift={5}
                glowColor="rgba(255, 188, 125, 0.2)"
                className="rounded-[26px]"
              >
                <ScrollParallaxImage
                  src={activeLevel.image}
                  alt={activeLevel.imageAlt}
                  speed={16}
                  className="aspect-[4/3] w-full rounded-[26px] bg-[#220C32] shadow-[0_24px_60px_-30px_rgba(24,5,43,0.42)]"
                />
              </TiltSurface>

              {activeLevel.pricing ? (
                <div className="mt-6 rounded-2xl border border-[#18052B]/12 bg-white p-6">
                  <div className="divide-y divide-[#18052B]/10">
                    {activeLevel.pricing.map((tier) => (
                      <div
                        key={tier.label}
                        className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="text-sm font-medium text-[#4A3D5C]">
                          {tier.label}
                        </span>
                        <span className="font-display text-2xl text-[#18052B] tabular-nums">
                          {tier.price}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-[#18052B]/12 bg-white p-6">
                  <p className="text-sm font-semibold text-[#18052B]">
                    Cohort Enrollment &amp; Waitlist
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A3D5C]">
                    {activeLevel.schedule}
                  </p>
                </div>
              )}
            </div>

            {/* Right: Full Copy, Prerequisites, Notes & CTA */}
            <div className="lg:col-span-7">
              <h3 className="font-serif text-3xl font-medium leading-[1.15] text-[#18052B] sm:text-4xl">
                {activeLevel.title}
              </h3>

              <p className="mt-3 flex items-center gap-2 text-sm font-medium text-[#68587D] tabular-nums sm:text-base">
                <Calendar
                  className="h-4 w-4 shrink-0 text-[#301A50]"
                  strokeWidth={1.5}
                />
                <span>{activeLevel.schedule}</span>
              </p>

              <div className="mt-6 space-y-4 text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                {activeLevel.description.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-7 space-y-3 border-t border-[#18052B]/12 pt-5 text-sm leading-relaxed text-[#4A3D5C]">
                <p className="flex items-start gap-2.5">
                  <Compass
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#301A50]"
                    strokeWidth={1.5}
                  />
                  <span>
                    <strong className="font-semibold text-[#18052B]">
                      Prerequisites:
                    </strong>{" "}
                    {activeLevel.prerequisites}
                  </span>
                </p>

                {activeLevel.notes?.map((note) => (
                  <p key={note} className="flex items-start gap-2.5">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#68587D]"
                      strokeWidth={1.5}
                    />
                    <span>{note}</span>
                  </p>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#18052B]/10 pt-7">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={activeLevel.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-3 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
                  >
                    <span>{activeLevel.ctaLabel}</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </a>

                  <Link
                    href="/contact"
                    className="text-sm font-medium text-[#4A3D5C] underline transition-colors hover:text-[#18052B]"
                  >
                    Group Discounts &amp; Questions
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous Huna level"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#18052B]/18 text-[#18052B] transition-colors hover:border-[#18052B] hover:bg-[#18052B] hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next Huna level"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#18052B]/18 text-[#18052B] transition-colors hover:border-[#18052B] hover:bg-[#18052B] hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>

      {/* All 3 Levels Always-Accessible Hairline Comparison Strip */}
      <div className="mt-16 border-t border-[#18052B]/14 pt-12">
        <div className="grid grid-cols-1 divide-y divide-[#18052B]/12 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {levels.map((level, index) => {
            const isSelected = index === activeIndex;
            return (
              <div
                key={level.level}
                className="flex flex-col justify-between py-6 first:pt-0 last:pb-0 lg:px-8 lg:py-0 lg:first:pl-0 lg:last:pr-0"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="group text-left"
                  >
                    <h4
                      className={`font-serif text-2xl font-medium transition-colors ${
                        isSelected
                          ? "text-[#18052B] underline decoration-[#FFBC7D] decoration-2 underline-offset-4"
                          : "text-[#4A3D5C] group-hover:text-[#18052B]"
                      }`}
                    >
                      {level.title}
                    </h4>
                  </button>
                  <p className="mt-2 text-xs font-medium text-[#68587D] tabular-nums">
                    {level.schedule}
                  </p>

                  {level.pricing && (
                    <div className="mt-3 space-y-1 text-sm font-semibold text-[#18052B] tabular-nums">
                      {level.pricing.map((tier) => (
                        <p key={tier.label}>
                          {tier.label}: {tier.price}
                        </p>
                      ))}
                    </div>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-[#4A3D5C]">
                    <strong className="font-semibold text-[#18052B]">
                      Prerequisites:
                    </strong>{" "}
                    {level.prerequisites}
                  </p>

                  {level.notes && level.notes.length > 0 && (
                    <ul className="mt-2.5 space-y-1 text-xs leading-relaxed text-[#68587D]">
                      {level.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className="text-xs font-semibold text-[#301A50] underline transition-colors hover:text-[#18052B]"
                  >
                    {isSelected ? "Viewing Details Above" : "Inspect Full Level"}
                  </button>
                  <a
                    href={level.ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#18052B] hover:text-[#301A50]"
                  >
                    <span>{level.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
