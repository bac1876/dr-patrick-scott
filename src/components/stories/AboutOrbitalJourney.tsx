"use client";

import { useCallback, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import OrbitImages, { type OrbitImage } from "@/components/reactbits/OrbitImages";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";

interface JourneyMoment {
  src: string;
  alt: string;
  title: string;
  location: string;
  caption: string;
}

const JOURNEY_MOMENTS: JourneyMoment[] = [
  {
    src: "/assets/images/huna-oct-2026-04.jpg",
    alt: "Dr. Patrick Scott guiding a Huna lineage gathering in Kona, Hawaiʻi",
    title: "Huna Lineage Gathering",
    location: "Kona, Hawaiʻi",
    caption:
      "Guiding students through 28th-generation Ancient Hawaiian Healing Arts along the Kona coast.",
  },
  {
    src: "/assets/images/huna-oct-2026-03.jpg",
    alt: "Huna ceremony and teaching moment in Hawaiʻi",
    title: "Aloha & Sacred Practice",
    location: "Big Island, Hawaiʻi",
    caption:
      "Honoring living mana and traditional Hawaiian wisdom in direct, experiential ceremony.",
  },
  {
    src: "/assets/images/dr-patrick-portrait.jpg",
    alt: "Portrait of Dr. Patrick Scott, PhD, LCSW, Kumu of Huna",
    title: "Clinical Rigor & Lineage",
    location: "Las Vegas, Nevada",
    caption:
      "Over 35 years bridging Western clinical psychotherapy, executive advisory, and ancient healing arts.",
  },
  {
    src: "/assets/images/home-one-on-one-pathway.jpg",
    alt: "Dr. Patrick Scott in warm conversation outdoors with Ohana",
    title: "Ohana & Private Counsel",
    location: "Integral Life Systems",
    caption:
      "Heartfelt individual guidance grounded in clarity, compassion, and living in Pono.",
  },
  {
    src: "/assets/images/work-transformation.jpg",
    alt: "Dr. Patrick Scott facilitating a breakthrough during a live workshop",
    title: "Breakthrough In The Room",
    location: "San Diego, California",
    caption:
      "Real-time emotional release and intuitive expansion during live transformational immersions.",
  },
  {
    src: "/assets/images/huna-kona-055.jpg",
    alt: "Dr. Patrick Scott and Huna students together in Kona, Hawaiʻi",
    title: "Kona Coast Immersion",
    location: "Kona, Hawaiʻi",
    caption:
      "Deepening connection to land, ocean, and spiritual lineage in small-group island immersions.",
  },
  {
    src: "/assets/images/huna-l3-sd-group.jpg",
    alt: "Huna Level III community gathering in San Diego with Dr. Patrick Scott",
    title: "Huna Level III Ohana",
    location: "San Diego, California",
    caption:
      "A global ohana of practitioners cultivating intuition, energetic clarity, and grounded service.",
  },
  {
    src: "/assets/images/contact-patrick.jpg",
    alt: "Dr. Patrick Scott sharing a warm embrace with a community member",
    title: "Leading With Pure Aloha",
    location: "Global Community",
    caption:
      "Every gathering begins and ends with authentic human connection and lasting transformation.",
  },
];

const ORBIT_IMAGES: OrbitImage[] = JOURNEY_MOMENTS.map((moment) => ({
  src: moment.src,
  alt: moment.alt,
}));

const CENTER_EMBLEM = (
  <div className="flex h-20 w-20 items-center justify-center rounded-full border border-[#FFBC7D]/45 bg-[#18052B] p-2.5 sm:h-28 sm:w-28 sm:p-3.5 lg:h-36 lg:w-36 lg:p-4">
    <img
      src="/assets/brand/ILS-FINAL-LOGO-CIRCLE.png"
      alt="Integral Life Systems circular emblem"
      className="h-full w-full object-contain"
    />
  </div>
);

export function AboutOrbitalJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeMoment = JOURNEY_MOMENTS[activeIndex] ?? JOURNEY_MOMENTS[0];

  const handleItemClick = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const focusMoment = useCallback((nextIndex: number) => {
    const wrapped =
      ((nextIndex % JOURNEY_MOMENTS.length) + JOURNEY_MOMENTS.length) %
      JOURNEY_MOMENTS.length;
    setActiveIndex(wrapped);
    const target = stageRef.current?.querySelector<HTMLElement>(
      `[data-orbit-item="${wrapped}"]`
    );
    target?.click();
  }, []);

  return (
    <section
      aria-label="Moments Along the Path"
      className="relative overflow-hidden border-t border-white/10 bg-[#18052B] py-20 text-white sm:py-28"
    >
      {/* Restrained ambient radiance centered behind the orbital stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 52%, rgba(123, 63, 228, 0.22) 0%, rgba(255, 188, 125, 0.08) 38%, rgba(24, 5, 43, 0) 74%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Moments Along the Path"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4 max-w-[60ch]">
              <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                Drag the orbit or select any photograph to bring a chapter from
                Hawaiʻi, San Diego, and Las Vegas into focus around the Integral
                Life Systems emblem.
              </p>
            </RevealBlock>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => focusMoment(activeIndex - 1)}
              aria-label="Focus previous photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#220C32] text-[#EFE9DF] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => focusMoment(activeIndex + 1)}
              aria-label="Focus next photograph"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/18 bg-[#220C32] text-[#EFE9DF] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={() => setPaused((prev) => !prev)}
              aria-pressed={paused}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/18 bg-[#220C32] px-4 text-xs font-medium text-[#EFE9DF] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
            >
              {paused ? (
                <>
                  <Play className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" strokeWidth={1.75} />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3D Orbital Photo Stage */}
        <div
          ref={stageRef}
          className="mt-10 w-full sm:mt-14"
        >
          <OrbitImages
            images={ORBIT_IMAGES}
            shape="ellipse"
            radiusX={390}
            radiusY={165}
            itemSize={128}
            duration={34}
            showPath
            pathColor="rgba(255, 188, 125, 0.24)"
            pathWidth={1.25}
            draggable
            clickToFront
            depth={0.45}
            hoverScale={1.16}
            itemRadius={18}
            paused={paused}
            onItemClick={handleItemClick}
            centerContent={CENTER_EMBLEM}
            className="max-w-5xl"
          />
        </div>

        {/* Focused Photograph Editorial Caption Strip */}
        <div
          aria-live="polite"
          className="mt-10 flex flex-col justify-between gap-6 border-t border-white/12 pt-7 sm:mt-12 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-serif text-2xl font-medium text-white sm:text-3xl">
                {activeMoment.title}
              </h3>
              <span className="text-sm font-medium text-[#FFBC7D]">
                {activeMoment.location}
              </span>
            </div>
            <p className="mt-2.5 text-base leading-relaxed text-[#D8CEE6]">
              {activeMoment.caption}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select an orbiting photograph"
            className="flex shrink-0 items-center gap-2"
          >
            {JOURNEY_MOMENTS.map((moment, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={moment.src}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Focus ${moment.title}`}
                  onClick={() => focusMoment(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isSelected
                      ? "w-7 bg-[#FFBC7D]"
                      : "w-2 bg-white/25 hover:bg-white/55"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
