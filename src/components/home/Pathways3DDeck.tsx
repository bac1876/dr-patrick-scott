"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { SUPPORT_PATHWAYS, type SupportPathway } from "@/data/site";
import { FEATURED_LIVE_EVENT } from "@/data/events";
import { EASE_EXPO, RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";

const PATHWAY_MEDIA_CONFIG: Record<string, { src?: string; objectPosition: string }> = {
  "online-programs": {
    objectPosition: "object-center",
  },
  "live-events": {
    objectPosition: "object-[50%_42%]",
  },
  "work-with-me": {
    // Distinct verified 1-on-1 coaching photograph so the Ohana patio craft photo
    // is showcased uniquely in the Former Clients section right below.
    src: "/assets/images/work-transformation.jpg",
    objectPosition: "object-[50%_20%]",
  },
};

interface Pathway3DCardProps {
  pathway: SupportPathway;
  isActive: boolean;
  isDesktop: boolean;
  prefersReducedMotion: boolean;
  onActivate: () => void;
}

function Pathway3DCard({
  pathway,
  isActive,
  isDesktop,
  prefersReducedMotion,
  onActivate,
}: Pathway3DCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(35);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24, mass: 0.6 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24, mass: 0.6 });
  const glowX = useSpring(rawGlowX, { stiffness: 240, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 240, damping: 28 });

  const specularSheen = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(255, 188, 125, 0.24) 0%, rgba(164, 126, 232, 0.14) 36%, transparent 72%)`;

  const mediaOverride = PATHWAY_MEDIA_CONFIG[pathway.id];
  const imgSrc = mediaOverride?.src ?? pathway.image;
  const imgPos = mediaOverride?.objectPosition ?? "object-center";

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 14);
    rawRotateX.set((0.5 - py) * 12);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    onActivate();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const showFullCopy = !isDesktop || isActive;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={
        isDesktop && !prefersReducedMotion
          ? {
              flexGrow: isActive ? 1.55 : 1,
              y: isActive ? -8 : 0,
            }
          : undefined
      }
      transition={{ type: "spring", stiffness: 210, damping: 28, mass: 0.9 }}
      style={{
        perspective: 1200,
        flexBasis: isDesktop ? 0 : "auto",
        flexGrow: isDesktop ? (isActive ? 1.55 : 1) : undefined,
      }}
      className="min-w-0"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={`h-full rounded-[26px] transition-shadow duration-500 ${
          isActive
            ? "shadow-[0_32px_64px_-26px_rgba(12,2,26,0.72)]"
            : "shadow-[0_18px_36px_-24px_rgba(12,2,26,0.4)]"
        }`}
      >
        <Link
          href={pathway.href}
          onFocus={onActivate}
          className={`group relative flex h-full min-h-[430px] w-full flex-col justify-end overflow-hidden rounded-[26px] border bg-[#18052B] transition-colors duration-500 sm:min-h-[470px] lg:h-[560px] ${
            isActive
              ? "border-[#FFBC7D]/85"
              : "border-white/15 hover:border-[#FFBC7D]/55"
          }`}
        >
          {/* Full-bleed verified pathway photography */}
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={imgSrc}
              alt={pathway.imageAlt}
              loading="lazy"
              className={`h-full w-full object-cover ${imgPos} transition-transform duration-700 ease-out ${
                isActive ? "scale-[1.06] brightness-95" : "scale-100 brightness-[0.76]"
              }`}
            />
            {/* Deep architectural vignette & bottom scrim for guaranteed AAA text legibility */}
            <div
              className="absolute inset-0 transition-opacity duration-500"
              style={{
                background: isActive
                  ? "linear-gradient(180deg, rgba(24, 5, 43, 0.12) 0%, rgba(24, 5, 43, 0.42) 42%, rgba(24, 5, 43, 0.92) 78%, rgba(24, 5, 43, 0.98) 100%)"
                  : "linear-gradient(180deg, rgba(24, 5, 43, 0.28) 0%, rgba(24, 5, 43, 0.62) 48%, rgba(24, 5, 43, 0.95) 84%, rgba(24, 5, 43, 0.99) 100%)",
              }}
              aria-hidden="true"
            />
          </div>

          {/* Pointer-following Hawaiian-gold & lavender specular light sheen */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: specularSheen }}
              animate={{ opacity: isHovered ? 1 : isActive ? 0.36 : 0 }}
              transition={{ duration: 0.35, ease: EASE_EXPO }}
              className="pointer-events-none absolute inset-0 z-10"
            />
          )}

          {/* Luminous warm Hawaiian-gold top rim light when active */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 top-0 z-10 h-px transition-opacity duration-500 ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
            style={{
              background:
                "linear-gradient(90deg, transparent 6%, rgba(255, 188, 125, 0.95) 50%, transparent 94%)",
            }}
          />

          {/* Foreground 3D-elevated editorial content */}
          <div
            className="relative z-20 flex flex-col p-7 sm:p-8 lg:p-9"
            style={
              prefersReducedMotion
                ? undefined
                : { transform: "translateZ(26px)" }
            }
          >
            <h3 className="font-serif text-3xl font-medium leading-[1.12] tracking-[-0.015em] text-white sm:text-[2.15rem]">
              {pathway.title}
            </h3>

            {pathway.subtitle && (
              <p className="mt-2 font-serif text-lg italic text-[#FFBC7D]">
                {pathway.subtitle}
              </p>
            )}

            <motion.div
              initial={false}
              animate={{
                opacity: showFullCopy ? 1 : 0.78,
                maxHeight: showFullCopy ? 220 : 72,
              }}
              transition={{ duration: 0.48, ease: EASE_EXPO }}
              className="overflow-hidden"
            >
              <p className="mt-4 font-sans text-sm leading-[1.7] text-[#E6DEF2] sm:text-[0.98rem]">
                {pathway.description}
              </p>
            </motion.div>

            <div className="mt-7 flex items-center justify-between border-t border-white/15 pt-5">
              <span
                className={`text-sm font-semibold tracking-[0.02em] transition-colors duration-300 sm:text-base ${
                  isActive
                    ? "text-[#FFBC7D]"
                    : "text-white group-hover:text-[#FFBC7D]"
                }`}
              >
                {pathway.ctaLabel}
              </span>

              <span
                className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                  isActive
                    ? "bg-[#FFBC7D] text-[#18052B] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    : "bg-white/12 text-white group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]"
                }`}
              >
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
              </span>
            </div>
          </div>
        </Link>
      </motion.div>
    </motion.div>
  );
}

function NextImmersionSpotlightBar({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const barRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 30 });

  const borderShimmer = useMotionTemplate`radial-gradient(460px circle at ${smoothX}% ${smoothY}%, rgba(255, 188, 125, 0.85) 0%, rgba(168, 128, 232, 0.35) 38%, rgba(255, 255, 255, 0.12) 72%)`;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <RevealBlock delay={0.2} className="mt-14">
      <div
        ref={barRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative rounded-[24px] p-[1px]"
      >
        {/* Static hairline base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[24px] bg-white/14"
        />
        {/* Hover-reactive gold border shimmer */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ background: borderShimmer }}
            animate={{ opacity: hovered ? 1 : 0.28 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
            className="pointer-events-none absolute inset-0 rounded-[24px]"
          />
        )}

        <div className="relative flex flex-col items-start justify-between gap-6 rounded-[23px] bg-[#220C32] px-7 py-7 sm:px-9 sm:py-8 lg:flex-row lg:items-center">
          <div className="space-y-2.5">
            <h3 className="font-serif text-2xl font-medium leading-[1.2] text-white sm:text-[1.85rem]">
              Next Live Immersion: {FEATURED_LIVE_EVENT.title}
            </h3>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#D8CEE6]">
              <span className="inline-flex items-center gap-2 tabular-nums">
                <Calendar className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.6} />
                {FEATURED_LIVE_EVENT.dateLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.6} />
                {FEATURED_LIVE_EVENT.location}
              </span>
            </div>
          </div>

          <Magnet padding={40} magnetStrength={4} maxOffset={8} scale={1.02}>
            <StarBorder
              as={Link}
              href="/live-events"
              color="#FFBC7D"
              trailColor="#9D6BFF"
              duration={5.2}
              thickness={1.35}
              radius={999}
              hover="lap"
              sparkle
              backgroundColor="#18052B"
              textColor="#FFBC7D"
              borderColor="rgba(255, 188, 125, 0.36)"
              className="group shrink-0 gap-2.5 !px-6 !py-3.5 text-sm font-semibold transition-colors duration-300 hover:text-white"
            >
              <span>Explore Live Events</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.9}
              />
            </StarBorder>
          </Magnet>
        </div>
      </div>
    </RevealBlock>
  );
}

export function Pathways3DDeck() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const [isDesktop, setIsDesktop] = useState<boolean>(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const updateMatch = () => setIsDesktop(mediaQuery.matches);
    updateMatch();
    mediaQuery.addEventListener("change", updateMatch);
    return () => mediaQuery.removeEventListener("change", updateMatch);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#18052B] pb-24 pt-24 sm:pb-32 sm:pt-32 lg:pb-36 lg:pt-36">
      {/* Upper Ice-Mist Architectural Gallery transitioning with precision out of #18052B */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[56%] sm:h-[54%] lg:h-[58%]"
        style={{
          background:
            "linear-gradient(180deg, #DFE7EE 0%, #E6ECF0 16%, #EEF2F5 64%, #E6ECF0 100%)",
        }}
      />

      {/* Sculpted architectural drop veil along the #18052B -> #E6ECF0 top threshold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{
          background:
            "linear-gradient(180deg, rgba(24, 5, 43, 0.16) 0%, rgba(24, 5, 43, 0.045) 44%, transparent 100%)",
        }}
      />

      {/* Soft sunlit zenith luminescence over the Ice-Mist gallery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[36%]"
        style={{
          background:
            "radial-gradient(ellipse 68% 58% at 50% 0%, rgba(255, 255, 255, 0.62) 0%, transparent 74%)",
        }}
      />

      {/* Luminous gold-tinted horizon hairline where Ice-Mist meets Midnight Violet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[56%] h-px sm:top-[54%] lg:top-[58%]"
        style={{
          background:
            "linear-gradient(90deg, rgba(255, 188, 125, 0.08) 0%, rgba(255, 188, 125, 0.42) 50%, rgba(255, 188, 125, 0.08) 100%)",
        }}
      />

      {/* Concentric orbital geometry anchored on the Ice-Mist canvas */}
      <div
        className="pointer-events-none absolute left-1/2 top-12 -translate-x-1/2 opacity-45"
        aria-hidden="true"
      >
        <OrbitRings
          size={780}
          variant="dark"
          animate={!prefersReducedMotion}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Section Heading on crisp Ice-Mist ground */}
        <div className="mx-auto max-w-3xl text-center">
          <SplitWordReveal
            text="Here's How I Can Support You"
            as="h2"
            className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-[#18052B] sm:text-5xl lg:text-[3.65rem]"
          />

          <RevealBlock delay={0.14} className="mt-5">
            <p className="mx-auto max-w-2xl font-sans text-base leading-[1.7] text-[#4A3D5C] sm:text-lg">
              Begin at your own pace online, gather in person for live energy immersions, or
              partner privately one-on-one to clear deep blocks and manifest your authentic life.
            </p>
          </RevealBlock>
        </div>

        {/* Interactive 3D Perspective Spotlight Deck */}
        <RevealBlock delay={0.18} className="mt-14 sm:mt-16">
          <div className="flex flex-col gap-6 lg:flex-row lg:gap-7">
            {SUPPORT_PATHWAYS.map((pathway, index) => (
              <Pathway3DCard
                key={pathway.id}
                pathway={pathway}
                isActive={activeIndex === index}
                isDesktop={isDesktop}
                prefersReducedMotion={prefersReducedMotion}
                onActivate={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </RevealBlock>

        {/* Next Featured Live Immersion Spotlight Bar */}
        <NextImmersionSpotlightBar prefersReducedMotion={prefersReducedMotion} />
      </div>
    </section>
  );
}
