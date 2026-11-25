"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { SUPPORT_PATHWAYS } from "@/data/site";
import { FEATURED_LIVE_EVENT } from "@/data/events";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";

const PATHWAY_MEDIA_CONFIG: Record<string, { src?: string; objectPosition: string }> = {
  "online-programs": {
    objectPosition: "object-center",
  },
  "live-events": {
    objectPosition: "object-[50%_58%]",
  },
  "work-with-me": {
    // Distinct verified 1-on-1 coaching photograph so the Ohana patio craft photo
    // is showcased uniquely in the Former Clients section right below.
    src: "/assets/images/work-transformation.jpg",
    objectPosition: "object-[50%_20%]",
  },
};

export function SupportPathwaysSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#E6ECF0] py-24 text-[#18052B] sm:py-32 lg:py-36">
      {/* Subtle concentric orbital watermark on crisp ice-mist surface */}
      <div
        className="pointer-events-none absolute left-1/2 top-16 -translate-x-1/2 opacity-50"
        aria-hidden="true"
      >
        <OrbitRings
          size={760}
          variant="dark"
          animate={!prefersReducedMotion}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <SplitWordReveal
            text="Here's How I Can Support You"
            as="h2"
            className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-[#18052B] sm:text-5xl lg:text-[3.5rem]"
          />

          <RevealBlock delay={0.14} className="mt-5">
            <p className="mx-auto max-w-2xl font-sans text-base leading-[1.7] text-[#4A3D5C] sm:text-lg">
              Begin at your own pace online, gather in person for live energy immersions, or
              partner privately one-on-one to clear deep blocks and manifest your authentic life.
            </p>
          </RevealBlock>
        </div>

        {/* 3-Pathway Editorial Showcase */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-9">
          {SUPPORT_PATHWAYS.map((pathway, index) => {
            const mediaOverride = PATHWAY_MEDIA_CONFIG[pathway.id];
            const imgSrc = mediaOverride?.src ?? pathway.image;
            const imgPos = mediaOverride?.objectPosition ?? "object-center";

            return (
              <RevealBlock key={pathway.id} delay={0.1 * index} className="flex">
                <Link
                  href={pathway.href}
                  className="group flex w-full flex-col overflow-hidden rounded-[24px] border border-[#18052B]/10 bg-[#F8F7FA] transition-colors duration-300 hover:border-[#301A50]/35"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#220C32]">
                    <img
                      src={imgSrc}
                      alt={pathway.imageAlt}
                      loading="lazy"
                      className={`h-full w-full object-cover ${imgPos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-7 sm:p-8">
                    <h3 className="font-serif text-2xl font-medium leading-[1.2] tracking-[-0.01em] text-[#18052B] transition-colors duration-300 group-hover:text-[#301A50] sm:text-[1.85rem]">
                      {pathway.title}
                    </h3>

                    {pathway.subtitle && (
                      <p className="mt-2 font-serif text-lg italic text-[#68587D]">
                        {pathway.subtitle}
                      </p>
                    )}

                    <p className="mt-4 flex-1 font-sans text-sm leading-[1.72] text-[#4A3D5C] sm:text-base">
                      {pathway.description}
                    </p>

                    <div className="mt-7 flex items-center justify-between border-t border-[#18052B]/10 pt-5">
                      <span className="text-sm font-semibold tracking-[0.01em] text-[#18052B] transition-colors group-hover:text-[#301A50]">
                        {pathway.ctaLabel}
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#301A50]">
                        <ArrowUpRight className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.75} />
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealBlock>
            );
          })}
        </div>

        {/* Next Featured Live Gathering Strip */}
        <RevealBlock delay={0.22} className="mt-16 border-t border-[#18052B]/12 pt-10">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-[1.75rem]">
                Next Featured Live Immersion: {FEATURED_LIVE_EVENT.title}
              </h3>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#4A3D5C]">
                <span className="inline-flex items-center gap-2 tabular-nums">
                  <Calendar className="h-4 w-4 text-[#68587D]" strokeWidth={1.6} />
                  {FEATURED_LIVE_EVENT.dateLabel}
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#68587D]" strokeWidth={1.6} />
                  {FEATURED_LIVE_EVENT.location}
                </span>
              </div>
            </div>

            <Link
              href="/live-events"
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#18052B] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#301A50]"
            >
              <span>View Full 2026–2027 Schedule</span>
              <ArrowRight
                className="h-4 w-4 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
