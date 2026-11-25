"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Sparkles,
} from "lucide-react";
import { STFU_PROGRAM } from "@/data/programs";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { TiltSurface } from "@/components/SubpagePrimitives";

type StfuStageId = "realm-travels" | "workshop" | "coaching";

interface StageMeta {
  id: StfuStageId;
  shortTitle: string;
  timing: string;
}

const STAGES: StageMeta[] = [
  {
    id: "realm-travels",
    shortTitle: "Friday Realm Travels",
    timing: "Fri · 3:00 PM – 8:00 PM (PST)",
  },
  {
    id: "workshop",
    shortTitle: "2-Day STFU! Workshop",
    timing: "Sat & Sun · 10:00 AM – 4:00 PM (PST)",
  },
  {
    id: "coaching",
    shortTitle: "6-Month STFU! Coaching Cohort",
    timing: "Bi-Monthly Zoom + Peer Coaching",
  },
];

export function StfuJourneyArc() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStage = STAGES[activeIndex] ?? STAGES[0];
  const progressFraction = (activeIndex + 1) / STAGES.length;

  return (
    <div>
      {/* 3-Stage Clickable Immersion Arc + Animated Progress Hairline */}
      <div className="relative">
        <div
          role="tablist"
          aria-label="STFU! 3-Stage Immersion Arc"
          className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-4"
        >
          {STAGES.map((stage, index) => {
            const isActive = index === activeIndex;
            const isCompleted = index <= activeIndex;

            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`stfu-stage-tab-${stage.id}`}
                aria-selected={isActive}
                aria-controls={`stfu-stage-panel-${stage.id}`}
                onClick={() => setActiveIndex(index)}
                className={`relative rounded-2xl border px-5 py-4 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-[#FFBC7D]/60 text-white"
                    : "border-white/12 bg-white/[0.02] text-[#D8CEE6] hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="stfu-stage-pill"
                    aria-hidden="true"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.1 }
                        : { type: "spring", stiffness: 350, damping: 32 }
                    }
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-[#301A50]/90 shadow-[0_14px_34px_-16px_rgba(255,188,125,0.35)]"
                  />
                )}

                <span className="relative z-10 flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-[#FFBC7D] shadow-[0_0_12px_rgba(255,188,125,0.85)]"
                        : isCompleted
                          ? "bg-[#FFBC7D]/55"
                          : "bg-white/25"
                    }`}
                  />
                  <span className="font-serif text-xl font-medium sm:text-2xl">
                    {stage.shortTitle}
                  </span>
                </span>

                <span
                  className={`relative z-10 mt-1.5 block pl-5 text-xs tabular-nums transition-colors ${
                    isActive ? "text-[#FFBC7D]" : "text-[#B5A6CA]"
                  }`}
                >
                  {stage.timing}
                </span>
              </button>
            );
          })}
        </div>

        {/* Animated 1px Hawaiian Gold Progress Hairline */}
        <div
          aria-hidden="true"
          className="relative mt-6 h-px w-full overflow-hidden bg-white/12"
        >
          <motion.div
            initial={false}
            animate={{ scaleX: progressFraction }}
            transition={
              prefersReducedMotion
                ? { duration: 0.1 }
                : { type: "spring", stiffness: 260, damping: 30 }
            }
            style={{ transformOrigin: "left center" }}
            className="h-full w-full bg-gradient-to-r from-[#9d6bff] via-[#FFBC7D] to-[#FFBC7D]"
          />
        </div>
      </div>

      {/* Stage Content Stage with TiltSurface Photography */}
      <div className="mt-12 sm:mt-14">
        <AnimatePresence mode="wait">
          {activeStage.id === "realm-travels" && (
            <motion.div
              key="realm-travels"
              id="stfu-stage-panel-realm-travels"
              role="tabpanel"
              aria-labelledby="stfu-stage-tab-realm-travels"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.34, ease: EASE_EXPO }}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
            >
              <div className="space-y-5 lg:col-span-6">
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[22px]"
                >
                  <div className="overflow-hidden rounded-[22px] border border-white/12 bg-[#18052B]">
                    <img
                      src={STFU_PROGRAM.images.realmTravels}
                      alt="Friday evening Realm Travels intimate session with Dr. Patrick Scott"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </TiltSurface>

                <TiltSurface
                  maxTilt={3.5}
                  lift={4}
                  glowColor="rgba(157, 107, 255, 0.22)"
                  className="rounded-[22px]"
                >
                  <div className="overflow-hidden rounded-[22px] border border-white/12 bg-[#18052B]">
                    <img
                      src={STFU_PROGRAM.images.cosmos}
                      alt="Cosmic alignment atmosphere for Realm Travels"
                      className="aspect-[21/9] w-full object-cover"
                    />
                  </div>
                </TiltSurface>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl">
                  {STFU_PROGRAM.realmTravels.title}
                </h3>

                <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] tabular-nums sm:text-base">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span>{STFU_PROGRAM.realmTravels.schedule}</span>
                </p>

                <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                  {STFU_PROGRAM.realmTravels.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/12 pt-6">
                  <p className="font-serif text-xl italic leading-relaxed text-[#FFBC7D]">
                    “{STFU_PROGRAM.realmTravels.footnote}”
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={STFU_PROGRAM.checkoutLinks.realmTravels.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                    >
                      <span>{STFU_PROGRAM.checkoutLinks.realmTravels.label}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(1)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] underline transition-colors hover:text-white"
                    >
                      <span>Continue to 2-Day STFU! Workshop</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeStage.id === "workshop" && (
            <motion.div
              key="workshop"
              id="stfu-stage-panel-workshop"
              role="tabpanel"
              aria-labelledby="stfu-stage-tab-workshop"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.34, ease: EASE_EXPO }}
              className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-6">
                <h3 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl">
                  {STFU_PROGRAM.workshop.title}
                </h3>

                <p className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] tabular-nums sm:text-base">
                  <Clock className="h-4 w-4" strokeWidth={1.5} />
                  <span>{STFU_PROGRAM.workshop.schedule}</span>
                </p>

                <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                  {STFU_PROGRAM.workshop.paragraphs.map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-7 border-t border-white/12 pt-6">
                  <p className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D]">
                    <Sparkles className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    <span>{STFU_PROGRAM.workshop.bonus.title}</span>
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={STFU_PROGRAM.checkoutLinks.workshopOnly.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                    >
                      <span>{STFU_PROGRAM.checkoutLinks.workshopOnly.label}</span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(2)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] underline transition-colors hover:text-white"
                    >
                      <span>Explore 6-Month Cohort</span>
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[24px]"
                >
                  <div className="overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B]">
                    <img
                      src={STFU_PROGRAM.images.workshop}
                      alt="STFU! 2-day experiential workshop in session"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </TiltSurface>

                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(157, 107, 255, 0.2)"
                  className="rounded-[24px]"
                >
                  <div className="overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B]">
                    <img
                      src={STFU_PROGRAM.images.workshopSecondary}
                      alt="Participants practicing live intuitive calibration with Dr. Patrick Scott"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </TiltSurface>
              </div>
            </motion.div>
          )}

          {activeStage.id === "coaching" && (
            <motion.div
              key="coaching"
              id="stfu-stage-panel-coaching"
              role="tabpanel"
              aria-labelledby="stfu-stage-tab-coaching"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.34, ease: EASE_EXPO }}
              className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16"
            >
              <div className="lg:col-span-6">
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[24px]"
                >
                  <div className="overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B]">
                    <img
                      src={STFU_PROGRAM.images.coaching}
                      alt="STFU! Executive Coaching cohort session"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                </TiltSurface>
              </div>

              <div className="lg:col-span-6">
                <h3 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl">
                  {STFU_PROGRAM.coachingIntensive.title}
                </h3>

                <p className="mt-3 font-serif text-xl italic text-[#FFBC7D]">
                  {STFU_PROGRAM.coachingIntensive.disclaimer}
                </p>

                <p className="mt-5 text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                  {STFU_PROGRAM.coachingIntensive.intro}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-white/12 pt-5 text-sm text-[#D8CEE6]">
                  {STFU_PROGRAM.coachingIntensive.components.map((item) => (
                    <li key={item.title} className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.75}
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={STFU_PROGRAM.checkoutLinks.coachingWaitlist.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                  >
                    <span>
                      {STFU_PROGRAM.checkoutLinks.coachingWaitlist.label}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </a>

                  <a
                    href="#coaching-cohort"
                    className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] underline transition-colors hover:text-white"
                  >
                    <span>Full 6-Month Details Below</span>
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
