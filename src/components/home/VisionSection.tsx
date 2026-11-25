"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { HERO_CONTENT, MISSION_AND_VISION } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";

export function VisionSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#301A50] py-24 text-white sm:py-32 lg:py-36">
      {/* Subtle orbital watermark anchored off-center */}
      <div
        className="pointer-events-none absolute -right-40 top-1/2 -translate-y-1/2 opacity-25"
        aria-hidden="true"
      >
        <OrbitRings
          size={620}
          variant="gold"
          animate={!prefersReducedMotion}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Cosmic Vision Photograph */}
          <RevealBlock className="lg:col-span-6">
            <div className="overflow-hidden rounded-[28px] border border-white/15 bg-[#18052B]">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={HERO_CONTENT.posterSrc}
                  alt="Silhouette gazing into a luminous purple and gold night sky representing awakened vision"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </RevealBlock>

          {/* Vision Editorial Copy */}
          <div className="lg:col-span-6">
            <SplitWordReveal
              text={MISSION_AND_VISION.visionTitle}
              as="h2"
              className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]"
            />

            <RevealBlock delay={0.14} className="mt-7">
              <p className="font-serif text-2xl font-normal leading-[1.36] text-white sm:text-[1.85rem]">
                {MISSION_AND_VISION.visionStatement}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.22} className="mt-6">
              <p className="max-w-xl font-sans text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                {MISSION_AND_VISION.visionHighlight}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.3} className="mt-10 border-t border-white/15 pt-7">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.02em] text-[#FFBC7D] transition-colors hover:text-white sm:text-base"
              >
                <span>Meet Dr. Patrick Scott &amp; His Lineage</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
