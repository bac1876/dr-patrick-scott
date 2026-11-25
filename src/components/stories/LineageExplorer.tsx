"use client";

import React, { useCallback, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import type { LineageTeacher } from "@/data/about";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { BreathingAura } from "@/components/SubpagePrimitives";

export interface LineageExplorerProps {
  teachers: LineageTeacher[];
  proverb?: string;
}

const LINEAGE_CONTEXT: Record<string, string> = {
  "Dr. Matt James":
    "Over 20 years of dedicated apprenticeship in the 28th-generation Ancient Hawaiian Healing Arts lineage, culminating in receiving the title of Kumu (master teacher) in 2016.",
  "Dr. Deepak Chopra":
    "Grounded in mind-body integration and energetic vitality through direct study of Ayurvedic principles, informing Dr. Patrick's holistic approach to wellness.",
  "Dr. Brian Weiss":
    "Bridging clinical hypnotherapy with transpersonal regression to help individuals gently release deeply held emotional patterns and uncover lasting clarity.",
  "Buddhism (50+ Years)":
    "More than five decades of personal contemplative discipline alongside national and international leadership, anchoring every session in presence and compassion.",
};

export function LineageExplorer({ teachers, proverb }: LineageExplorerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeTeacher = teachers[activeIndex] ?? teachers[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + teachers.length) % teachers.length);
  }, [teachers.length]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % teachers.length);
  }, [teachers.length]);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      handleNext();
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      handlePrev();
    }
  };

  if (!activeTeacher) return null;

  const extraContext = LINEAGE_CONTEXT[activeTeacher.name];

  return (
    <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch lg:gap-8">
      {/* Interactive Lineage Switcher Rail */}
      <div
        role="tablist"
        aria-label="Spiritual lineage and teachers"
        onKeyDown={handleKeyDown}
        className="flex flex-col gap-2.5 lg:col-span-5"
      >
        {teachers.map((teacher, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={teacher.name}
              id={`lineage-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`lineage-panel-${index}`}
              onClick={() => setActiveIndex(index)}
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") {
                  setActiveIndex(index);
                }
              }}
              className={`group relative flex w-full items-center justify-between gap-4 rounded-2xl px-6 py-5 text-left transition-colors focus-visible:outline-none ${
                isActive
                  ? "text-white"
                  : "border border-[#18052B]/10 bg-white text-[#18052B] hover:border-[#301A50]/35 hover:bg-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="lineage-tab"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 340, damping: 32 }
                  }
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-[#FFBC7D]/55 bg-[#18052B] shadow-[0_14px_34px_-16px_rgba(24,5,43,0.45)]"
                />
              )}

              <div className="relative z-10 min-w-0">
                <span
                  className={`block font-serif text-2xl font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#18052B] group-hover:text-[#301A50]"
                  }`}
                >
                  {teacher.name}
                </span>
                <span
                  className={`mt-1 block text-sm transition-colors ${
                    isActive ? "text-[#FFBC7D]" : "text-[#68587D]"
                  }`}
                >
                  {teacher.tradition}
                </span>
              </div>

              <span
                aria-hidden="true"
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-[#FFBC7D]/15 text-[#FFBC7D]"
                    : "bg-[#F8F7FA] text-[#68587D] group-hover:text-[#18052B]"
                }`}
              >
                <Compass className="h-4 w-4" strokeWidth={1.6} />
              </span>
            </button>
          );
        })}
      </div>

      {/* Editorial Detail Stage */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B] p-8 text-white sm:p-10 lg:col-span-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 opacity-60"
        >
          <BreathingAura colorHex="#FFBC7D" className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_92%_10%,rgba(133,61,230,0.22),transparent_68%)]"
        />

        <div className="relative z-10 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTeacher.name}
              id={`lineage-panel-${activeIndex}`}
              role="tabpanel"
              aria-labelledby={`lineage-tab-${activeIndex}`}
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.32, ease: EASE_EXPO }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <h3 className="font-serif text-3xl font-medium tracking-[-0.01em] text-white sm:text-4xl">
                  {activeTeacher.name}
                </h3>
                <p className="mt-2 font-serif text-xl italic text-[#FFBC7D] sm:text-2xl">
                  {activeTeacher.tradition}
                </p>

                <div className="mt-7 border-t border-white/12 pt-7">
                  <p className="max-w-[54ch] text-lg leading-[1.7] text-white sm:text-xl">
                    {activeTeacher.note}
                  </p>
                  {extraContext && (
                    <p className="mt-4 max-w-[56ch] text-base leading-[1.75] text-[#D8CEE6]">
                      {extraContext}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Lineage Footer & Controls */}
        <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6">
          <p className="font-serif text-base italic text-[#D8CEE6] sm:text-lg">
            {proverb || "“Think not all wisdom is in your school.”"}
          </p>

          <div className="flex items-center gap-2.5">
            <span className="tabular-nums mr-1 text-xs font-medium text-[#B5A6CA]">
              {activeIndex + 1} / {teachers.length}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous lineage tradition"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next lineage tradition"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
