"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  Video,
  Compass,
} from "lucide-react";
import type { LiveEventItem } from "@/data/events";
import type { HunaLevel } from "@/data/programs";
import { EASE_EXPO } from "@/components/MotionPrimitives";

export type ScheduleFilterKey =
  | "all"
  | "huna"
  | "stfu"
  | "hoo-kuu"
  | "master-class";

const FILTER_OPTIONS: { key: ScheduleFilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "huna", label: "Huna" },
  { key: "stfu", label: "STFU! & Realm Travels" },
  { key: "hoo-kuu", label: "Ho'o Ku'u" },
  { key: "master-class", label: "Master Class" },
];

export interface EventScheduleFilterProps {
  events: readonly LiveEventItem[];
  hunaLevels: readonly HunaLevel[];
  hunaWaitlistUrl: string;
}

function getCategoryLabel(event: LiveEventItem): string {
  if (event.category === "hoo-kuu") return "Ho'o Ku'u";
  if (event.category === "master-class") return "Master Class";
  return "STFU! & Realm Travels";
}

function isExternalUrl(url: string): boolean {
  return url.startsWith("http://") || url.startsWith("https://");
}

export function EventScheduleFilter({
  events,
  hunaLevels,
  hunaWaitlistUrl,
}: EventScheduleFilterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<ScheduleFilterKey>("all");

  const filteredEvents = useMemo(() => {
    if (activeFilter === "all") return events;
    if (activeFilter === "stfu") {
      return events.filter((e) => e.category === "in-person");
    }
    if (activeFilter === "hoo-kuu") {
      return events.filter((e) => e.category === "hoo-kuu");
    }
    if (activeFilter === "master-class") {
      return events.filter((e) => e.category === "master-class");
    }
    return [];
  }, [events, activeFilter]);

  const counts: Record<ScheduleFilterKey, number> = useMemo(
    () => ({
      all: events.length,
      huna: hunaLevels.length,
      stfu: events.filter((e) => e.category === "in-person").length,
      "hoo-kuu": events.filter((e) => e.category === "hoo-kuu").length,
      "master-class": events.filter((e) => e.category === "master-class")
        .length,
    }),
    [events, hunaLevels]
  );

  return (
    <div>
      {/* Sliding Spring Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter live events by program"
        className="flex flex-wrap items-center gap-2.5 border-b border-[#18052B]/12 pb-8"
      >
        {FILTER_OPTIONS.map((option) => {
          const isSelected = activeFilter === option.key;
          return (
            <button
              key={option.key}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveFilter(option.key)}
              className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 ${
                isSelected
                  ? "text-white"
                  : "border border-[#18052B]/14 bg-white text-[#4A3D5C] hover:border-[#18052B]/35 hover:text-[#18052B]"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="event-cat-pill"
                  aria-hidden="true"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.1 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className="pointer-events-none absolute inset-0 rounded-full bg-[#18052B] shadow-[0_8px_24px_-12px_rgba(24,5,43,0.65)]"
                />
              )}
              <span className="relative z-10">{option.label}</span>
              <span
                className={`relative z-10 text-xs tabular-nums transition-colors ${
                  isSelected ? "text-[#FFBC7D]" : "text-[#68587D]"
                }`}
              >
                {counts[option.key]}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive Spotlight Ledger */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_EXPO }}
        >
          {activeFilter === "huna" ? (
            <div className="divide-y divide-[#18052B]/12">
              {hunaLevels.map((level) => {
                const external = isExternalUrl(level.ctaUrl);
                return (
                  <article
                    key={level.level}
                    className="group relative -mx-4 grid grid-cols-1 items-start gap-6 rounded-2xl px-4 py-9 transition-all duration-300 hover:bg-white hover:shadow-[0_18px_48px_-32px_rgba(24,5,43,0.22)] sm:-mx-6 sm:px-6 lg:grid-cols-12 lg:gap-8"
                  >
                    {/* 1px Left & Bottom Gold Hairlines on Hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-[#FFBC7D] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-[#FFBC7D]/85 via-[#FFBC7D]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    <div className="lg:col-span-3">
                      <div className="overflow-hidden rounded-2xl bg-[#220C32]">
                        <img
                          src={level.image}
                          alt={level.imageAlt}
                          className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                      <p className="mt-3 inline-flex items-center gap-2 rounded-lg px-2.5 py-1 -ml-2.5 text-sm font-medium text-[#18052B] tabular-nums transition-colors duration-300 group-hover:bg-[#18052B] group-hover:text-[#FFBC7D]">
                        <Calendar
                          className="h-4 w-4 shrink-0 text-[#68587D] transition-colors duration-300 group-hover:text-[#FFBC7D]"
                          strokeWidth={1.5}
                        />
                        <span>{level.schedule}</span>
                      </p>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                          {level.title}
                        </h3>
                        <span className="rounded-full border border-[#18052B]/14 bg-white px-3 py-0.5 text-xs font-medium text-[#4A3D5C] transition-colors group-hover:border-[#FFBC7D]/70">
                          Huna Lineage
                        </span>
                      </div>
                      <p className="mt-3 text-base leading-[1.7] text-[#4A3D5C]">
                        {level.description[0]}
                      </p>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#68587D]">
                        <strong className="font-semibold text-[#18052B]">
                          Prerequisites:
                        </strong>{" "}
                        {level.prerequisites}
                      </p>
                      {level.pricing && (
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-[#18052B] tabular-nums">
                          {level.pricing.map((item) => (
                            <span key={item.label}>
                              {item.label}: {item.price}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-start gap-3 lg:col-span-3 lg:items-end">
                      {external ? (
                        <a
                          href={level.ctaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
                        >
                          <span>{level.ctaLabel}</span>
                          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/12 text-[#FFBC7D] transition-colors duration-300 group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]">
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4"
                              strokeWidth={1.75}
                            />
                            <ArrowUpRight
                              aria-hidden="true"
                              className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                              strokeWidth={1.75}
                            />
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={level.ctaUrl}
                          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
                        >
                          <span>{level.ctaLabel}</span>
                          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/12 text-[#FFBC7D] transition-colors duration-300 group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]">
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4"
                              strokeWidth={1.75}
                            />
                            <ArrowUpRight
                              aria-hidden="true"
                              className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                              strokeWidth={1.75}
                            />
                          </span>
                        </Link>
                      )}

                      <Link
                        href="/huna"
                        className="text-sm font-medium text-[#4A3D5C] underline transition-colors hover:text-[#18052B]"
                      >
                        View Full Huna Curriculum
                      </Link>
                    </div>
                  </article>
                );
              })}

              <div className="flex flex-col items-start justify-between gap-5 pt-8 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3">
                  <Compass
                    className="mt-1 h-5 w-5 shrink-0 text-[#301A50]"
                    strokeWidth={1.5}
                  />
                  <p className="max-w-xl text-sm leading-relaxed text-[#4A3D5C]">
                    Be the first notified as 2027 Kona, Mainland, and virtual
                    Huna dates open for enrollment.
                  </p>
                </div>
                <a
                  href={hunaWaitlistUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#18052B]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:border-[#18052B] hover:bg-[#18052B] hover:text-white"
                >
                  <span>Join Official Huna Waitlist</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          ) : (
            /* Chronological Spotlight Timeline Ledger for All / STFU / Ho'o Ku'u / Master Class */
            <div className="divide-y divide-[#18052B]/12">
              {filteredEvents.map((event) => {
                const external = isExternalUrl(event.registerUrl);
                const isOnlineOnly = event.format === "Online Via Zoom";

                return (
                  <article
                    key={event.id}
                    className="group relative -mx-4 grid grid-cols-1 items-start gap-6 rounded-2xl px-4 py-8 transition-all duration-300 hover:bg-white hover:shadow-[0_18px_48px_-32px_rgba(24,5,43,0.22)] sm:-mx-6 sm:px-6 lg:grid-cols-12 lg:gap-8"
                  >
                    {/* 1px Left & Bottom Gold Hairlines illuminating on row hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-4 left-0 w-px bg-gradient-to-b from-transparent via-[#FFBC7D] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-4 bottom-0 h-px bg-gradient-to-r from-[#FFBC7D]/90 via-[#FFBC7D]/35 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />

                    {/* Date & Time Column (date shifts smoothly into #FFBC7D spotlight on row hover) */}
                    <div className="lg:col-span-3">
                      <p className="inline-block rounded-xl px-3 py-1 -mx-3 font-serif text-2xl font-medium text-[#18052B] tabular-nums transition-all duration-300 group-hover:bg-[#18052B] group-hover:text-[#FFBC7D]">
                        {event.dateLabel}
                      </p>
                      <p className="mt-1.5 flex items-start gap-2 text-sm leading-relaxed text-[#68587D] tabular-nums">
                        <Clock
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#68587D] transition-colors group-hover:text-[#301A50]"
                          strokeWidth={1.5}
                        />
                        <span>{event.timeLabel}</span>
                      </p>

                      {event.image && (
                        <div className="mt-4 overflow-hidden rounded-xl bg-[#220C32]">
                          <img
                            src={event.image}
                            alt={event.title}
                            className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                      )}
                    </div>

                    {/* Title, Format & Editorial Description */}
                    <div className="lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-serif text-2xl font-medium leading-snug text-[#18052B] sm:text-[1.75rem]">
                          {event.title}
                        </h3>
                        <span className="rounded-full border border-[#18052B]/14 bg-white px-3 py-0.5 text-xs font-medium text-[#4A3D5C] transition-colors duration-300 group-hover:border-[#FFBC7D]/80 group-hover:bg-[#FFF9F2] group-hover:text-[#18052B]">
                          {getCategoryLabel(event)}
                        </span>
                      </div>

                      {event.subtitle && (
                        <p className="mt-1 font-serif text-base italic text-[#68587D]">
                          {event.subtitle}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#4A3D5C]">
                        <span className="inline-flex items-center gap-1.5">
                          {isOnlineOnly ? (
                            <Video
                              className="h-4 w-4 text-[#301A50]"
                              strokeWidth={1.5}
                            />
                          ) : (
                            <MapPin
                              className="h-4 w-4 text-[#301A50]"
                              strokeWidth={1.5}
                            />
                          )}
                          <span>{event.location}</span>
                        </span>
                        <span className="text-[#68587D]">{event.format}</span>
                      </div>

                      <p className="mt-3.5 max-w-2xl text-base leading-[1.7] text-[#4A3D5C]">
                        {event.description}
                      </p>
                    </div>

                    {/* Actions Column with Tactile Gold Arrow Slide */}
                    <div className="flex flex-wrap items-center gap-4 lg:col-span-3 lg:flex-col lg:items-end lg:gap-3">
                      {external ? (
                        <a
                          href={event.registerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#301A50]"
                        >
                          <span>{event.registerLabel}</span>
                          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/12 text-[#FFBC7D] transition-colors duration-300 group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]">
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.75}
                            />
                            <ArrowUpRight
                              aria-hidden="true"
                              className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                              strokeWidth={1.75}
                            />
                          </span>
                        </a>
                      ) : (
                        <Link
                          href={event.registerUrl}
                          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-[#18052B] py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#301A50]"
                        >
                          <span>{event.registerLabel}</span>
                          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-white/12 text-[#FFBC7D] transition-colors duration-300 group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]">
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-4 group-hover/btn:-translate-y-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              strokeWidth={1.75}
                            />
                            <ArrowUpRight
                              aria-hidden="true"
                              className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover/btn:translate-x-0 group-hover/btn:translate-y-0"
                              strokeWidth={1.75}
                            />
                          </span>
                        </Link>
                      )}

                      <Link
                        href={event.detailsHref}
                        className="text-sm font-medium text-[#4A3D5C] underline transition-colors hover:text-[#18052B]"
                      >
                        Program Details
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
