"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { OrbitRings } from "./OrbitRings";
import Magnet from "@/components/reactbits/Magnet";

export const EASE_EXPO: [number, number, number, number] = [0.19, 1, 0.22, 1];

/**
 * Reliable reveal hook: reveals immediately if `immediate`, via IntersectionObserver
 * (`useInView`), or whenever the element is at or above the viewport fold (preventing
 * elements from ever staying hidden after fast scrolls or hash anchor jumps).
 */
export function useReliableReveal(
  ref: React.RefObject<HTMLElement | null>,
  immediate = false
): boolean {
  const isInView = useInView(ref, { once: true, amount: "some" });
  const [revealed, setRevealed] = useState(immediate);

  useEffect(() => {
    if (immediate || isInView) {
      setRevealed(true);
    }
  }, [immediate, isInView]);

  useEffect(() => {
    if (revealed) return;

    const checkPosition = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 60) {
        setRevealed(true);
      }
    };

    checkPosition();
    window.addEventListener("scroll", checkPosition, { passive: true });
    window.addEventListener("resize", checkPosition, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkPosition);
      window.removeEventListener("resize", checkPosition);
    };
  }, [ref, revealed]);

  return revealed;
}

export interface SplitWordRevealProps {
  /** Plain text content to reveal word by word */
  text: string;
  /** Semantic HTML element to render */
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  /** Additional classes for typography and spacing */
  className?: string;
  /** Initial delay in seconds */
  delay?: number;
  /** Stagger interval between words in seconds */
  stagger?: number;
  /** Duration of each word rise in seconds */
  duration?: number;
  /** Set true for above-the-fold hero copy so it animates immediately on mount */
  immediate?: boolean;
}

export function SplitWordReveal({
  text,
  as: Tag = "h2",
  className = "",
  delay = 0,
  stagger = 0.045,
  duration = 0.78,
  immediate = false,
}: SplitWordRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLElement | null>(null);
  const revealed = useReliableReveal(containerRef, immediate);
  const words = text.trim().split(/\s+/);

  if (prefersReducedMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      aria-label={text}
    >
      {words.map((word, index) => {
        const wordTransition = {
          duration,
          delay: delay + index * stagger,
          ease: EASE_EXPO,
        };

        return (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]"
          >
            <motion.span
              className="inline-block will-change-transform"
              initial={{ y: "105%", opacity: 0.01 }}
              animate={revealed ? { y: "0%", opacity: 1 } : { y: "105%", opacity: 0.01 }}
              transition={wordTransition}
            >
              {word}
            </motion.span>
            {index < words.length - 1 ? "\u00A0" : ""}
          </span>
        );
      })}
    </Tag>
  );
}

export interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  /** Delay before reveal in seconds */
  delay?: number;
  /** Duration in seconds */
  duration?: number;
  /** Vertical start offset in pixels */
  y?: number;
  /** Set true for above-the-fold content to animate immediately on mount */
  immediate?: boolean;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  duration = 0.72,
  y = 20,
  immediate = false,
}: RevealBlockProps) {
  const prefersReducedMotion = useReducedMotion();
  const blockRef = useRef<HTMLDivElement | null>(null);
  const revealed = useReliableReveal(blockRef, immediate);

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={blockRef}
      className={className}
      initial={{ opacity: 0, y }}
      animate={revealed ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration, delay, ease: EASE_EXPO }}
    >
      {children}
    </motion.div>
  );
}

interface TrailItem {
  id: number;
  x: number;
  y: number;
  rotation: number;
  driftX: number;
  driftY: number;
  src: string;
}

interface AmbientPreviewSlot {
  positionClass: string;
  sizeClass: string;
  baseRotate: number;
  driftY: number;
  duration: number;
  depth: "near" | "mid" | "far";
  side: "left" | "right";
}

const AMBIENT_PREVIEW_SLOTS: AmbientPreviewSlot[] = [
  {
    positionClass: "left-[2%] top-[9%] lg:left-[3.5%]",
    sizeClass: "w-28 aspect-[4/3] lg:w-36",
    baseRotate: -10,
    driftY: 11,
    duration: 7.4,
    depth: "near",
    side: "left",
  },
  {
    positionClass: "left-[1%] top-[44%] lg:left-[2%]",
    sizeClass: "w-32 aspect-[4/3] lg:w-40",
    baseRotate: 7,
    driftY: -12,
    duration: 8.6,
    depth: "mid",
    side: "left",
  },
  {
    positionClass: "left-[5.5%] bottom-[8%] lg:left-[8%]",
    sizeClass: "w-28 aspect-[4/3] lg:w-36",
    baseRotate: -6,
    driftY: 9,
    duration: 6.9,
    depth: "far",
    side: "left",
  },
  {
    positionClass: "right-[2%] top-[9%] lg:right-[3.5%]",
    sizeClass: "w-28 aspect-[4/3] lg:w-36",
    baseRotate: 9,
    driftY: -10,
    duration: 7.8,
    depth: "near",
    side: "right",
  },
  {
    positionClass: "right-[1%] top-[44%] lg:right-[2%]",
    sizeClass: "w-32 aspect-[4/3] lg:w-40",
    baseRotate: -8,
    driftY: 11,
    duration: 8.2,
    depth: "mid",
    side: "right",
  },
  {
    positionClass: "right-[5.5%] bottom-[8%] lg:right-[8%]",
    sizeClass: "w-28 aspect-[4/3] lg:w-36",
    baseRotate: 6,
    driftY: -9,
    duration: 7.1,
    depth: "far",
    side: "right",
  },
];

export interface MouseTrailCTAProps {
  /** Large editorial serif headline */
  headline?: string;
  /** Optional concise invitation line below the headline */
  subcopy?: string;
  /** Primary pill button label */
  ctaLabel?: string;
  /** Primary pill button route or URL */
  ctaHref?: string;
  /** Circular portrait image displayed inside the pill CTA */
  avatarSrc?: string;
  /** Accessible alt text for the portrait avatar */
  avatarAlt?: string;
  /** Array of real workshop/retreat photo URLs spawned on cursor trail */
  trailImages?: string[];
  /** Surface theme: 'alabaster' (light contrast card) or 'plum' (deep aubergine/plum card) */
  variant?: "alabaster" | "plum";
  /** Optional wrapper section classes */
  className?: string;
}

export function MouseTrailCTA({
  headline = "Step Into Your Next Evolution",
  subcopy = "Step into a live room, a private breakthrough session, or an intimate Hawaiian lineage immersion with Dr. Patrick Scott.",
  ctaLabel = "Work With Dr. Patrick",
  ctaHref = "/work-with-me",
  avatarSrc = "/assets/brand/ILS-FINAL-LOGO-CIRCLE.png",
  avatarAlt = "Dr. Patrick Scott",
  trailImages = [],
  variant = "plum",
  className = "",
}: MouseTrailCTAProps) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastSpawnTimeRef = useRef<number>(0);
  const lastPosRef = useRef<{ x: number; y: number } | null>(null);
  const imageIndexRef = useRef<number>(0);
  const idCounterRef = useRef<number>(0);
  const timersRef = useRef<number[]>([]);

  const [trail, setTrail] = useState<TrailItem[]>([]);
  const [avatarFailed, setAvatarFailed] = useState(false);
  const [pointerInside, setPointerInside] = useState(false);

  // Pointer-following amethyst-gold radial aura spotlight coordinates (px)
  const rawAuraX = useMotionValue(0);
  const rawAuraY = useMotionValue(0);
  const auraX = useSpring(rawAuraX, { stiffness: 170, damping: 26, mass: 0.55 });
  const auraY = useSpring(rawAuraY, { stiffness: 170, damping: 26, mass: 0.55 });

  const isLight = variant === "alabaster";

  const pointerAura = useMotionTemplate`radial-gradient(400px circle at ${auraX}px ${auraY}px, ${
    isLight
      ? "rgba(255, 188, 125, 0.22) 0%, rgba(109, 63, 175, 0.08) 42%, transparent 72%"
      : "rgba(255, 188, 125, 0.16) 0%, rgba(142, 86, 224, 0.14) 38%, transparent 72%"
  })`;

  // Multi-depth ambient cursor parallax for the 6 floating edge photos
  const normCursorX = useMotionValue(0);
  const normCursorY = useMotionValue(0);
  const smoothCursorX = useSpring(normCursorX, { stiffness: 110, damping: 24 });
  const smoothCursorY = useSpring(normCursorY, { stiffness: 110, damping: 24 });

  const leftNearX = useTransform(smoothCursorX, [-0.5, 0.5], [-18, 18]);
  const leftNearY = useTransform(smoothCursorY, [-0.5, 0.5], [-13, 13]);
  const leftMidX = useTransform(smoothCursorX, [-0.5, 0.5], [13, -13]);
  const leftMidY = useTransform(smoothCursorY, [-0.5, 0.5], [10, -10]);
  const leftFarX = useTransform(smoothCursorX, [-0.5, 0.5], [-9, 9]);
  const leftFarY = useTransform(smoothCursorY, [-0.5, 0.5], [-7, 7]);

  const rightNearX = useTransform(smoothCursorX, [-0.5, 0.5], [18, -18]);
  const rightNearY = useTransform(smoothCursorY, [-0.5, 0.5], [13, -13]);
  const rightMidX = useTransform(smoothCursorX, [-0.5, 0.5], [-13, 13]);
  const rightMidY = useTransform(smoothCursorY, [-0.5, 0.5], [-10, 10]);
  const rightFarX = useTransform(smoothCursorX, [-0.5, 0.5], [9, -9]);
  const rightFarY = useTransform(smoothCursorY, [-0.5, 0.5], [7, -7]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (!prefersReducedMotion) {
        rawAuraX.set(x);
        rawAuraY.set(y);
        normCursorX.set(x / rect.width - 0.5);
        normCursorY.set(y / rect.height - 0.5);
      }

      if (prefersReducedMotion || trailImages.length === 0) return;

      const now = Date.now();
      if (now - lastSpawnTimeRef.current < 72) return;

      let vx = 0;
      let vy = 0;
      if (lastPosRef.current) {
        const dx = x - lastPosRef.current.x;
        const dy = y - lastPosRef.current.y;
        if (Math.hypot(dx, dy) < 28) return;
        vx = Math.max(-14, Math.min(14, dx * 0.16));
        vy = Math.max(-10, Math.min(12, dy * 0.14));
      }

      lastSpawnTimeRef.current = now;
      lastPosRef.current = { x, y };

      const src = trailImages[imageIndexRef.current % trailImages.length];
      imageIndexRef.current += 1;

      const id = ++idCounterRef.current;
      const tiltPattern = [-9, 7, -5, 10, -7, 6];
      const baseTilt = tiltPattern[id % tiltPattern.length];
      const rotation = Math.max(-13, Math.min(13, baseTilt + vx * 0.25));

      setTrail((prev) => [
        ...prev.slice(-9),
        {
          id,
          x,
          y,
          rotation,
          driftX: vx,
          driftY: vy + 12,
          src,
        },
      ]);

      const timerId = window.setTimeout(() => {
        setTrail((prev) => prev.filter((item) => item.id !== id));
      }, 1350);
      timersRef.current.push(timerId);
    },
    [prefersReducedMotion, trailImages, normCursorX, normCursorY, rawAuraX, rawAuraY]
  );

  const handleMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion) return;
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        rawAuraX.set(event.clientX - rect.left);
        rawAuraY.set(event.clientY - rect.top);
      }
      setPointerInside(true);
    },
    [prefersReducedMotion, rawAuraX, rawAuraY]
  );

  const handleMouseLeave = useCallback(() => {
    setPointerInside(false);
    normCursorX.set(0);
    normCursorY.set(0);
    lastPosRef.current = null;
  }, [normCursorX, normCursorY]);

  const getAmbientParallax = (slot: AmbientPreviewSlot) => {
    if (slot.side === "left") {
      if (slot.depth === "near") return { x: leftNearX, y: leftNearY };
      if (slot.depth === "mid") return { x: leftMidX, y: leftMidY };
      return { x: leftFarX, y: leftFarY };
    }
    if (slot.depth === "near") return { x: rightNearX, y: rightNearY };
    if (slot.depth === "mid") return { x: rightMidX, y: rightMidY };
    return { x: rightFarX, y: rightFarY };
  };

  return (
    <section className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            background: isLight
              ? "radial-gradient(ellipse 85% 75% at 50% 42%, #FFFFFF 0%, #F3EFF8 54%, #E6ECF0 100%)"
              : "radial-gradient(ellipse 86% 74% at 50% 40%, #260F3F 0%, #1C0832 54%, #140424 100%)",
          }}
          className={`relative overflow-hidden rounded-[28px] px-6 py-24 text-center sm:px-12 sm:py-32 lg:py-36 ${
            isLight
              ? "border border-[#18052B]/14 text-[#18052B]"
              : "border border-[#FFBC7D]/24 text-white"
          }`}
        >
          {/* Warm sculptural celestial zenith glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 52% 45% at 50% 0%, rgba(255, 188, 125, 0.24) 0%, transparent 72%)"
                : "radial-gradient(ellipse 58% 48% at 50% 6%, rgba(255, 188, 125, 0.17) 0%, rgba(128, 76, 206, 0.14) 44%, transparent 76%)",
            }}
          />

          {/* Top luminous gold threshold line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px"
            style={{
              background: isLight
                ? "linear-gradient(90deg, transparent 14%, rgba(24, 5, 43, 0.18) 50%, transparent 86%)"
                : "linear-gradient(90deg, transparent 10%, rgba(255, 188, 125, 0.5) 50%, transparent 90%)",
            }}
          />

          {/* Pointer-following radial amethyst-gold aura spotlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: pointerAura }}
              animate={{ opacity: pointerInside ? 1 : 0 }}
              transition={{ duration: 0.45, ease: EASE_EXPO }}
              className="pointer-events-none absolute inset-0 z-[5]"
            />
          )}

          {/* Orbiting concentric geometric brand rings */}
          <div className="pointer-events-none absolute -right-40 -top-40 opacity-50">
            <OrbitRings
              size={480}
              variant={isLight ? "dark" : "light"}
              animate={!prefersReducedMotion}
            />
          </div>
          <div className="pointer-events-none absolute -bottom-44 -left-40 opacity-45">
            <OrbitRings
              size={460}
              variant={isLight ? "dark" : "gold"}
              animate={!prefersReducedMotion}
            />
          </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.22]">
            <OrbitRings
              size={660}
              variant={isLight ? "dark" : "gold"}
              animate={!prefersReducedMotion}
            />
          </div>

          {/* 6 Ambient Floating Edge Photos (gentle parallax + perpetual breath before first cursor move) */}
          {trailImages.length > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 hidden md:block"
            >
              {AMBIENT_PREVIEW_SLOTS.map((slot, idx) => {
                const src = trailImages[idx % trailImages.length];
                const parallax = getAmbientParallax(slot);

                return (
                  <motion.div
                    key={`ambient-slot-${idx}`}
                    style={
                      prefersReducedMotion
                        ? { rotate: slot.baseRotate }
                        : parallax
                    }
                    className={`absolute ${slot.positionClass}`}
                  >
                    <motion.div
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : {
                              y: [0, slot.driftY, 0],
                              rotate: [
                                slot.baseRotate,
                                slot.baseRotate + (idx % 2 === 0 ? 2.5 : -2.5),
                                slot.baseRotate,
                              ],
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: slot.duration,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                      className={`${slot.sizeClass} overflow-hidden rounded-2xl border ${
                        isLight
                          ? "border-[#18052B]/14 opacity-45"
                          : "border-[#FFBC7D]/30 opacity-55"
                      }`}
                    >
                      <img
                        src={src}
                        alt=""
                        loading="eager"
                        className="h-full w-full object-cover object-[center_22%]"
                      />
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Interactive cursor-driven vivid photo trail layer */}
          {!prefersReducedMotion && trailImages.length > 0 && (
            <div
              className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
              aria-hidden="true"
            >
              <AnimatePresence>
                {trail.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{
                      opacity: 0,
                      scale: 0.72,
                      rotate: item.rotation - 4,
                    }}
                    animate={{
                      opacity: 0.96,
                      scale: 1,
                      rotate: item.rotation,
                    }}
                    exit={{
                      opacity: 0,
                      scale: 0.88,
                      x: item.driftX,
                      y: item.driftY,
                      transition: {
                        duration: 0.48,
                        ease: EASE_EXPO,
                      },
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 270,
                      damping: 23,
                      mass: 0.75,
                    }}
                    style={{
                      left: item.x,
                      top: item.y,
                    }}
                    className={`absolute w-28 aspect-[4/3] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl md:w-36 md:rounded-2xl ${
                      isLight
                        ? "shadow-[0_18px_36px_-14px_rgba(24,5,43,0.28)]"
                        : "shadow-[0_20px_40px_-14px_rgba(8,2,18,0.72)]"
                    }`}
                  >
                    <img
                      src={item.src}
                      alt=""
                      className="h-full w-full object-cover object-[center_22%]"
                      loading="eager"
                    />
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 rounded-xl border md:rounded-2xl ${
                        isLight
                          ? "border-[#18052B]/18"
                          : "border-[#FFBC7D]/30"
                      }`}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {/* Subtle center contrast veil so foreground copy stays effortless to read over photo blooms */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[18]"
            style={{
              background: isLight
                ? "radial-gradient(ellipse 56% 64% at 50% 50%, rgba(248, 247, 250, 0.78) 0%, rgba(248, 247, 250, 0.25) 58%, transparent 82%)"
                : "radial-gradient(ellipse 58% 66% at 50% 50%, rgba(20, 4, 36, 0.76) 0%, rgba(20, 4, 36, 0.28) 58%, transparent 84%)",
            }}
          />

          {/* Foreground editorial invitation content */}
          <div className="relative z-20 mx-auto flex max-w-2xl flex-col items-center">
            <SplitWordReveal
              text={headline}
              as="h2"
              className={`font-serif text-4xl font-medium leading-[1.06] tracking-[-0.015em] sm:text-6xl lg:text-[4.25rem] ${
                isLight ? "text-[#18052B]" : "text-white"
              }`}
            />

            {subcopy && (
              <RevealBlock delay={0.14} className="mt-6 max-w-xl">
                <p
                  className={`text-base leading-relaxed sm:text-lg ${
                    isLight ? "text-[#4A3D5C]" : "text-[#E2D8EE]"
                  }`}
                >
                  {subcopy}
                </p>
              </RevealBlock>
            )}

            <RevealBlock delay={0.24} className="mt-10">
              <Magnet padding={52} magnetStrength={3.6} maxOffset={11} scale={1.025}>
                <Link
                  href={ctaHref}
                  className={`group relative inline-flex items-center gap-3.5 rounded-full py-2.5 pl-2.5 pr-6 text-sm font-semibold tracking-[0.01em] transition-all duration-300 active:scale-[0.99] sm:text-base ${
                    isLight
                      ? "bg-[#18052B] text-white shadow-[0_18px_36px_-16px_rgba(24,5,43,0.45)] hover:bg-[#301A50]"
                      : "bg-white text-[#18052B] shadow-[0_20px_42px_-16px_rgba(255,188,125,0.34)] hover:bg-[#FFBC7D]"
                  }`}
                >
                  {/* Luminous Hawaiian-gold ringed Dr. Patrick portrait avatar */}
                  <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-[2px] ring-2 ring-[#FFBC7D]/85 transition-all duration-300 group-hover:ring-[#FFBC7D]">
                    <span className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-[#301A50]">
                      {!avatarFailed ? (
                        <img
                          src={avatarSrc}
                          alt={avatarAlt}
                          onError={() => setAvatarFailed(true)}
                          className="h-full w-full object-cover object-top"
                        />
                      ) : (
                        <span className="font-display text-xs font-bold text-[#FFBC7D]">
                          PS
                        </span>
                      )}
                    </span>
                  </span>

                  <span>{ctaLabel}</span>

                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isLight
                        ? "bg-white/14 text-[#FFBC7D]"
                        : "bg-[#18052B]/12 text-[#18052B]"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.9} />
                  </span>
                </Link>
              </Magnet>
            </RevealBlock>

            {/* Calm high-trust office microcopy */}
            <RevealBlock delay={0.32} className="mt-7">
              <p
                className={`font-sans text-xs tracking-[0.02em] tabular-nums sm:text-[0.8125rem] ${
                  isLight ? "text-[#5A4B6E]" : "text-[#C9BADD]"
                }`}
              >
                Las Vegas Office ·{" "}
                <a
                  href="tel:+17027927080"
                  className={`underline-offset-4 transition-colors ${
                    isLight
                      ? "text-[#18052B] hover:underline"
                      : "text-[#EFE9DF] hover:text-[#FFBC7D] hover:underline"
                  }`}
                >
                  702-792-7080
                </a>{" "}
                · Personal responses from Dr. Patrick&apos;s team
              </p>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
