"use client";

import React from "react";
import { useReducedMotion } from "motion/react";
import { MISSION_AND_VISION, VALUES } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";

export function MissionValuesSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="mission"
      className="relative overflow-x-clip bg-gradient-to-b from-[#18052B] via-[#1C082F] to-[#220C32] py-24 text-white sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Editorial Column: Mission Statement + Orbital Geometry */}
          <div className="relative lg:sticky lg:top-28 lg:col-span-5">
            <div
              className="pointer-events-none absolute -left-32 -top-24 opacity-35"
              aria-hidden="true"
            >
              <OrbitRings
                size={460}
                variant="light"
                animate={!prefersReducedMotion}
              />
            </div>

            <div className="relative z-10">
              <SplitWordReveal
                text={MISSION_AND_VISION.missionTitle}
                as="h2"
                className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]"
              />

              <RevealBlock delay={0.14} className="mt-7">
                <p className="font-serif text-2xl font-normal italic leading-[1.35] text-[#D8CEE6] sm:text-[1.95rem]">
                  &ldquo;{MISSION_AND_VISION.missionStatement}&rdquo;
                </p>
              </RevealBlock>

              <RevealBlock delay={0.24} className="mt-10">
                <figure className="overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B]">
                  <div className="aspect-[3/2] w-full overflow-hidden">
                    <img
                      src={MISSION_AND_VISION.workshopPhoto}
                      alt={MISSION_AND_VISION.workshopPhotoAlt}
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="px-5 py-3.5 text-xs leading-relaxed text-[#B5A6CA]">
                    Kumu Patrick Scott during an immersive Huna training in Las Vegas
                  </figcaption>
                </figure>
              </RevealBlock>
            </div>
          </div>

          {/* Right Column: Four Core Values Architectural Typographic Ledger */}
          <div className="relative z-10 lg:col-span-7 lg:pl-6">
            <RevealBlock className="mb-8">
              <h3 className="font-serif text-2xl font-medium tracking-[-0.01em] text-[#D8CEE6] sm:text-3xl">
                Our Four Core Values
              </h3>
            </RevealBlock>

            <dl className="divide-y divide-[#68587D]/35 border-y border-[#68587D]/35">
              {VALUES.map((value, index) => (
                <RevealBlock key={value.title} delay={0.08 * index}>
                  <div className="group py-9 transition-colors duration-300 sm:py-11">
                    <div className="grid grid-cols-1 items-baseline gap-4 sm:grid-cols-12 sm:gap-8">
                      <dt className="sm:col-span-5">
                        <span className="font-display text-3xl font-normal tracking-[0.02em] text-white transition-colors duration-300 group-hover:text-[#FFBC7D] sm:text-[2.35rem]">
                          {value.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="mt-3 block h-px w-10 bg-[#68587D]/60 transition-all duration-500 group-hover:w-20 group-hover:bg-[#FFBC7D]"
                        />
                      </dt>
                      <dd className="font-sans text-base leading-[1.7] text-[#D8CEE6] transition-colors duration-300 group-hover:text-white sm:col-span-7 sm:text-lg">
                        {value.description}
                      </dd>
                    </div>
                  </div>
                </RevealBlock>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
