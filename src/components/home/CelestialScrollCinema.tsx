"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, Pause, Play, X } from "lucide-react";
import { HERO_CONTENT, MISSION_AND_VISION, SITE_INFO, VALUES } from "@/data/site";
import { FEATURED_VIDEOS } from "@/data/media";
import { EASE_EXPO, RevealBlock } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { SplineAstrolabe } from "@/components/home/SplineAstrolabe";

interface CinemaChapter {
  id: string;
  label: string;
  scrollTarget: number;
}

const CINEMA_CHAPTERS: CinemaChapter[] = [
  { id: "awaken", label: "Awaken", scrollTarget: 0.0 },
  { id: "mission", label: "Mission", scrollTarget: 0.36 },
  { id: "values", label: "Values", scrollTarget: 0.63 },
  { id: "vision", label: "Vision", scrollTarget: 0.91 },
];

function useIsDesktopLg(): boolean | null {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

export function CelestialScrollCinema() {
  const prefersReducedMotion = useReducedMotion();
  const isDesktopLg = useIsDesktopLg();

  const cinemaRef = useRef<HTMLDivElement | null>(null);
  const desktopVideoRef = useRef<HTMLVideoElement | null>(null);
  const mobileVideoRef = useRef<HTMLVideoElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);
  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [activeValueIndex, setActiveValueIndex] = useState<number>(0);
  const [hoveredValueIndex, setHoveredValueIndex] = useState<number | null>(null);

  const storyVideo = FEATURED_VIDEOS.hunaShort;

  // Scroll progress across the 380vh sticky cinema stage
  const { scrollYProgress } = useScroll({
    target: cinemaRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 24,
    mass: 0.35,
  });

  // Track active chapter & progressive value illumination
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.24) {
      setActiveChapter(0);
    } else if (latest < 0.5) {
      setActiveChapter(1);
    } else if (latest < 0.76) {
      setActiveChapter(2);
      const localProgress = Math.min(0.999, Math.max(0, (latest - 0.5) / 0.26));
      setActiveValueIndex(Math.floor(localProgress * VALUES.length));
    } else {
      setActiveChapter(3);
    }
  });

  // Background Hawaiian ocean video scale & dynamic twilight-violet overlay
  const videoScale = useTransform(smoothProgress, [0, 1], [1.0, 1.14]);
  const overlayOpacity = useTransform(
    smoothProgress,
    [0, 0.24, 0.5, 0.76, 1],
    [0.42, 0.68, 0.78, 0.82, 0.84]
  );

  // Chapter 4 Cosmic Starfield Eye crossfade
  const cosmosOpacity = useTransform(smoothProgress, [0.7, 0.84, 1], [0, 0.86, 0.92]);
  const cosmosScale = useTransform(smoothProgress, [0.7, 1], [1.08, 1.0]);

  // 3D Astrolabe choreography across all 4 chapters
  const astrolabeX = useTransform(
    smoothProgress,
    [0, 0.21, 0.31, 0.47, 0.55, 0.73, 0.82, 1],
    ["23%", "23%", "-24%", "-24%", "0%", "0%", "-25%", "-25%"]
  );
  const astrolabeY = useTransform(
    smoothProgress,
    [0, 0.24, 0.5, 0.76, 1],
    ["0%", "2%", "0%", "-2%", "-3%"]
  );
  const astrolabeScale = useTransform(
    smoothProgress,
    [0, 0.21, 0.31, 0.47, 0.55, 0.73, 0.82, 1],
    [1.06, 1.04, 0.94, 0.94, 1.14, 1.14, 0.9, 0.9]
  );
  const astrolabeOpacity = useTransform(
    smoothProgress,
    [0, 0.22, 0.3, 0.48, 0.55, 0.73, 0.82, 1],
    [1, 0.96, 0.95, 0.92, 0.52, 0.52, 0.64, 0.64]
  );

  // Chapter 1 (Hero): Immediately visible at scrollY = 0 (opacity: 1, blur: 0px)
  const ch1Opacity = useTransform(smoothProgress, [0, 0.17, 0.25], [1, 1, 0]);
  const ch1Y = useTransform(smoothProgress, [0, 0.17, 0.25], [0, 0, -44]);
  const ch1BlurVal = useTransform(smoothProgress, [0, 0.18, 0.25], [0, 0, 8]);
  const ch1Filter = useMotionTemplate`blur(${ch1BlurVal}px)`;
  const scrollInviteOpacity = useTransform(smoothProgress, [0, 0.08], [1, 0]);

  // Chapter 2 (Mission): 0.24 -> 0.50
  const ch2Opacity = useTransform(
    smoothProgress,
    [0.21, 0.29, 0.45, 0.52],
    [0, 1, 1, 0]
  );
  const ch2Y = useTransform(
    smoothProgress,
    [0.21, 0.29, 0.45, 0.52],
    [42, 0, 0, -38]
  );
  const ch2BlurVal = useTransform(
    smoothProgress,
    [0.21, 0.29, 0.45, 0.52],
    [7, 0, 0, 7]
  );
  const ch2Filter = useMotionTemplate`blur(${ch2BlurVal}px)`;

  // Chapter 3 (Four Core Values): 0.50 -> 0.76
  const ch3Opacity = useTransform(
    smoothProgress,
    [0.47, 0.55, 0.71, 0.78],
    [0, 1, 1, 0]
  );
  const ch3Y = useTransform(
    smoothProgress,
    [0.47, 0.55, 0.71, 0.78],
    [42, 0, 0, -38]
  );
  const ch3BlurVal = useTransform(
    smoothProgress,
    [0.47, 0.55, 0.71, 0.78],
    [7, 0, 0, 7]
  );
  const ch3Filter = useMotionTemplate`blur(${ch3BlurVal}px)`;

  // Chapter 4 (Vision): 0.76 -> 1.00
  const ch4Opacity = useTransform(smoothProgress, [0.73, 0.82, 1], [0, 1, 1]);
  const ch4Y = useTransform(smoothProgress, [0.73, 0.82, 1], [42, 0, 0]);
  const ch4BlurVal = useTransform(smoothProgress, [0.73, 0.82, 1], [7, 0, 0]);
  const ch4Filter = useMotionTemplate`blur(${ch4BlurVal}px)`;

  // Sync ambient background videos with reduced-motion preference
  useEffect(() => {
    const videos = [desktopVideoRef.current, mobileVideoRef.current].filter(
      (v): v is HTMLVideoElement => v !== null
    );
    videos.forEach((video) => {
      if (prefersReducedMotion) {
        video.pause();
        setIsVideoPaused(true);
      } else {
        video.play().catch(() => {
          // Autoplay may be blocked; poster remains gracefully visible
        });
      }
    });
  }, [prefersReducedMotion]);

  // Accessible Story Video Modal keyboard, scroll-lock & focus management
  useEffect(() => {
    if (!isStoryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsStoryOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, true);
      triggerBtnRef.current?.focus();
    };
  }, [isStoryOpen]);

  const toggleAmbientVideo = useCallback(() => {
    const activeVideos = [desktopVideoRef.current, mobileVideoRef.current].filter(
      (v): v is HTMLVideoElement => v !== null
    );
    if (activeVideos.length === 0) return;

    const shouldPlay = isVideoPaused;
    activeVideos.forEach((video) => {
      if (shouldPlay) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
    setIsVideoPaused(!shouldPlay);
  }, [isVideoPaused]);

  const scrollToChapter = useCallback((chapterIndex: number) => {
    const chapter = CINEMA_CHAPTERS[chapterIndex];
    const container = cinemaRef.current;
    if (!chapter || !container) return;

    const rect = container.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollableDistance = Math.max(0, container.offsetHeight - window.innerHeight);
    const destination = containerTop + chapter.scrollTarget * scrollableDistance;

    window.scrollTo({
      top: Math.round(destination),
      behavior: "smooth",
    });
  }, []);

  const openStoryModal = useCallback((btn: HTMLButtonElement | null) => {
    triggerBtnRef.current = btn;
    setIsStoryOpen(true);
  }, []);

  const useStaticEditorialFlow = Boolean(prefersReducedMotion);
  const illuminatedValueIndex =
    hoveredValueIndex !== null ? hoveredValueIndex : activeValueIndex;

  return (
    <div className="relative bg-[#18052B] text-white">
      {/* =====================================================================
          DESKTOP PINNED 380VH CELESTIAL SCROLL CINEMA (lg+ & full motion)
         ===================================================================== */}
      {!useStaticEditorialFlow && (
        <section
          ref={cinemaRef}
          aria-label="Awaken, Mission, Values, and Vision"
          className="relative hidden lg:block h-[380vh] w-full bg-[#18052B]"
        >
          <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#18052B] perspective-cinema">
            {/* 1. Ambient Hawaiian Ocean Video Backdrop with Scroll Scale */}
            <motion.div
              style={{ scale: videoScale }}
              className="pointer-events-none absolute inset-0 origin-center will-change-transform"
              aria-hidden="true"
            >
              <video
                ref={desktopVideoRef}
                className="h-full w-full object-cover"
                src={HERO_CONTENT.videoSrc}
                poster={HERO_CONTENT.posterSrc}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              />
            </motion.div>

            {/* 2. Dynamic Twilight-Violet Scrim (0.42 oceanic purple -> 0.84 cosmic aubergine) */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: overlayOpacity }}
              className="pointer-events-none absolute inset-0"
            >
              <div
                className="h-full w-full"
                style={{
                  background:
                    "linear-gradient(155deg, rgba(24, 5, 43, 0.94) 0%, rgba(48, 26, 80, 0.84) 48%, rgba(24, 5, 43, 0.98) 100%)",
                }}
              />
            </motion.div>

            {/* Subtle left-side readability vignette for Chapter 1 ocean contrast */}
            <div
              aria-hidden="true"
              className="cinema-vignette pointer-events-none absolute inset-0"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-3/5"
              style={{
                background:
                  "linear-gradient(90deg, rgba(24, 5, 43, 0.72) 0%, rgba(24, 5, 43, 0.34) 68%, transparent 100%)",
              }}
            />

            {/* 3. Chapter 4 Cosmic Starfield Eye Atmospheric Crossfade */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: cosmosOpacity, scale: cosmosScale }}
              className="pointer-events-none absolute inset-0 will-change-transform"
            >
              <img
                src={HERO_CONTENT.posterSrc}
                alt=""
                className="cosmos-vision-mask h-full w-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(24, 5, 43, 0.32) 0%, rgba(24, 5, 43, 0.72) 52%, rgba(24, 5, 43, 0.92) 100%)",
                }}
              />
            </motion.div>

            {/* 4. Scroll-Choreographed Spline 3D Amethyst-Gold Astrolabe Centerpiece */}
            <motion.div
              aria-hidden="true"
              style={{
                x: astrolabeX,
                y: astrolabeY,
                scale: astrolabeScale,
                opacity: astrolabeOpacity,
              }}
              className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center mix-blend-screen will-change-transform"
            >
              <div className="h-[min(88vh,760px)] w-[min(88vh,760px)]">
                {isDesktopLg === true ? (
                  <SplineAstrolabe className="h-full w-full" priority />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <OrbitRings size={620} variant="gold" opacity={0.38} animate />
                  </div>
                )}
              </div>
            </motion.div>

            {/* ===============================================================
                CHAPTER 1: AWAKEN (HERO — 0.00 to 0.24, visible at scrollY = 0)
               =============================================================== */}
            <motion.div
              id="awaken"
              aria-hidden={activeChapter !== 0}
              style={{
                opacity: ch1Opacity,
                y: ch1Y,
                filter: ch1Filter,
              }}
              className={`absolute inset-0 z-20 flex items-center will-change-transform ${
                activeChapter === 0 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="mx-auto w-full max-w-7xl px-12 pr-28 pt-12">
                <div className="max-w-2xl xl:max-w-[44rem]">
                  {/* Circular ILS Emblem Lockup */}
                  <div className="mb-7 inline-flex items-center gap-4">
                    <div className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center rounded-full border border-[#FFBC7D]/45 bg-[#18052B]/75 p-1.5 shadow-[0_0_28px_rgba(255,188,125,0.18)]">
                      <img
                        src={SITE_INFO.brandAssets.logoCircle}
                        alt="Integral Life Systems circular emblem"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Primary Display Headline — Immediately Visible at scrollY = 0 */}
                  <h1 className="font-display text-[3.1rem] font-normal leading-[1.13] tracking-[0.015em] text-white xl:text-[3.85rem]">
                    {HERO_CONTENT.headline}
                  </h1>

                  {/* Exact Hero Subtitle */}
                  <p className="mt-6 max-w-xl font-sans text-lg leading-[1.74] text-[#D8CEE6]">
                    {HERO_CONTENT.subheadline}
                  </p>

                  {/* Interactive Primary & Story Modal CTAs */}
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <Link
                      href={HERO_CONTENT.primaryCta.href}
                      tabIndex={activeChapter === 0 ? 0 : -1}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#F8F7FA] py-2.5 pl-7 pr-2.5 text-base font-semibold tracking-[0.01em] text-[#18052B] transition-colors duration-300 hover:bg-[#FFBC7D]"
                    >
                      <span>{HERO_CONTENT.primaryCta.label}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </Link>

                    <button
                      type="button"
                      tabIndex={activeChapter === 0 ? 0 : -1}
                      onClick={(event) => openStoryModal(event.currentTarget)}
                      className="group inline-flex items-center gap-3 rounded-full border border-white/35 bg-[#18052B]/65 py-3.5 pl-5 pr-7 text-base font-medium tracking-[0.01em] text-white transition-colors duration-300 hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[#FFBC7D] transition-colors duration-300 group-hover:border-[#FFBC7D]">
                        <Play
                          className="h-3.5 w-3.5 translate-x-[1px] fill-current"
                          strokeWidth={1.5}
                        />
                      </span>
                      <span>Watch His Story</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ===============================================================
                CHAPTER 2: MY MISSION (0.24 to 0.50 — Right Editorial Column)
               =============================================================== */}
            <motion.div
              id="mission"
              aria-hidden={activeChapter !== 1}
              style={{
                opacity: ch2Opacity,
                y: ch2Y,
                filter: ch2Filter,
              }}
              className={`absolute inset-0 z-20 flex items-center will-change-transform ${
                activeChapter === 1 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-12 px-12 pr-28 pt-12">
                {/* Left 5 columns reserved cleanly for the gliding 3D Astrolabe */}
                <div className="col-span-5" aria-hidden="true" />

                {/* Right 7 columns: Mission Copy + Workshop Photograph */}
                <div className="col-span-7 space-y-6">
                  <h2 className="font-serif text-5xl font-medium leading-[1.08] tracking-[-0.015em] text-white xl:text-[3.75rem]">
                    {MISSION_AND_VISION.missionTitle}
                  </h2>

                  <p className="font-serif text-[1.75rem] font-normal italic leading-[1.34] text-[#F2ECF9] xl:text-[2.1rem]">
                    &ldquo;{MISSION_AND_VISION.missionStatement}&rdquo;
                  </p>

                  <figure className="overflow-hidden rounded-[22px] border border-white/14 bg-[#18052B]/80">
                    <div className="aspect-[16/9] max-h-[300px] w-full overflow-hidden">
                      <img
                        src={MISSION_AND_VISION.workshopPhoto}
                        alt={MISSION_AND_VISION.workshopPhotoAlt}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="px-5 py-3 text-xs leading-relaxed text-[#D8CEE6]/85">
                      Kumu Patrick Scott leading an immersive Huna training in Las Vegas
                    </figcaption>
                  </figure>
                </div>
              </div>
            </motion.div>

            {/* ===============================================================
                CHAPTER 3: FOUR CORE VALUES (0.50 to 0.76 — 2x2 Kinetic Grid)
               =============================================================== */}
            <motion.div
              id="values"
              aria-hidden={activeChapter !== 2}
              style={{
                opacity: ch3Opacity,
                y: ch3Y,
                filter: ch3Filter,
              }}
              className={`absolute inset-0 z-20 flex items-center will-change-transform ${
                activeChapter === 2 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="mx-auto w-full max-w-6xl px-12 pr-28 pt-10">
                <div className="mb-10 text-center">
                  <h2 className="font-serif text-5xl font-medium leading-[1.1] tracking-[-0.015em] text-white xl:text-[3.75rem]">
                    Our Four Core Values
                  </h2>
                </div>

                {/* Clean 2x2 Architectural Grid — Hairline 1px borders, zero nested cards, zero numbers */}
                <dl className="grid grid-cols-2 border-y border-white/14">
                  {VALUES.map((value, index) => {
                    const isIlluminated = illuminatedValueIndex === index;
                    const borderRightClass =
                      index % 2 === 0 ? "border-r border-white/14" : "";
                    const borderBottomClass =
                      index < 2 ? "border-b border-white/14" : "";

                    return (
                      <div
                        key={value.title}
                        onMouseEnter={() => setHoveredValueIndex(index)}
                        onMouseLeave={() => setHoveredValueIndex(null)}
                        className={`group relative px-9 py-9 transition-colors duration-500 xl:px-11 xl:py-11 ${borderRightClass} ${borderBottomClass} ${
                          isIlluminated ? "bg-[#220C32]/65" : "bg-[#18052B]/35"
                        }`}
                      >
                        <dt>
                          <span
                            className={`font-display text-3xl font-normal tracking-[0.02em] transition-colors duration-500 xl:text-[2.4rem] ${
                              isIlluminated ? "text-[#FFBC7D]" : "text-white"
                            }`}
                          >
                            {value.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className={`mt-4 block h-px transition-all duration-500 ${
                              isIlluminated
                                ? "w-24 bg-[#FFBC7D] shadow-[0_0_12px_rgba(255,188,125,0.75)]"
                                : "w-10 bg-white/25"
                            }`}
                          />
                        </dt>
                        <dd
                          className={`mt-4 font-sans text-base leading-[1.7] transition-colors duration-500 xl:text-lg ${
                            isIlluminated ? "text-white" : "text-[#D8CEE6]"
                          }`}
                        >
                          {value.description}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
              </div>
            </motion.div>

            {/* ===============================================================
                CHAPTER 4: MY VISION (0.76 to 1.00 — Cosmic Eye + Vision Copy)
               =============================================================== */}
            <motion.div
              id="vision"
              aria-hidden={activeChapter !== 3}
              style={{
                opacity: ch4Opacity,
                y: ch4Y,
                filter: ch4Filter,
              }}
              className={`absolute inset-0 z-20 flex items-center will-change-transform ${
                activeChapter === 3 ? "pointer-events-auto" : "pointer-events-none"
              }`}
            >
              <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-12 px-12 pr-28 pt-12">
                {/* Left 5 columns: Cosmic Starfield Eye Window harmonizing with the Astrolabe */}
                <div className="col-span-5">
                  <div className="overflow-hidden rounded-[26px] border border-white/15 bg-[#18052B]/70 shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={HERO_CONTENT.posterSrc}
                        alt="Luminous cosmic night sky reflecting awakened spiritual vision"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* Right 7 columns: Vision Statement + Glowing Meet Dr. Patrick CTA */}
                <div className="col-span-7">
                  <h2 className="font-serif text-5xl font-medium leading-[1.08] tracking-[-0.015em] text-white xl:text-[3.75rem]">
                    {MISSION_AND_VISION.visionTitle}
                  </h2>

                  <p className="mt-6 font-serif text-[1.7rem] font-normal leading-[1.36] text-white xl:text-[2rem]">
                    {MISSION_AND_VISION.visionStatement}
                  </p>

                  <p className="mt-5 max-w-xl font-sans text-base leading-[1.75] text-[#D8CEE6] xl:text-lg">
                    {MISSION_AND_VISION.visionHighlight}
                  </p>

                  <div className="mt-9">
                    <Link
                      href="/about"
                      tabIndex={activeChapter === 3 ? 0 : -1}
                      className="group inline-flex items-center gap-3 rounded-full bg-[#FFBC7D] py-3 pl-7 pr-3 text-base font-semibold tracking-[0.01em] text-[#18052B] shadow-[0_0_32px_rgba(255,188,125,0.34)] transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_rgba(255,188,125,0.52)]"
                    >
                      <span>Meet Dr. Patrick</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ===============================================================
                INTERACTIVE RIGHT-EDGE CHAPTER NAVIGATION RAIL
               =============================================================== */}
            <nav
              aria-label="Story chapters"
              className="absolute right-6 top-1/2 z-30 -translate-y-1/2 xl:right-10"
            >
              <ul className="flex flex-col items-end gap-3">
                {CINEMA_CHAPTERS.map((chapter, index) => {
                  const isActive = activeChapter === index;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => scrollToChapter(index)}
                        aria-current={isActive ? "step" : undefined}
                        className="group relative flex items-center gap-3 rounded-full py-1.5 pl-3 pr-2 text-right transition-colors"
                      >
                        <span
                          className={`text-xs font-medium tracking-[0.06em] transition-all duration-300 ${
                            isActive
                              ? "text-[#FFBC7D] opacity-100"
                              : "text-[#D8CEE6]/70 opacity-75 group-hover:text-white group-hover:opacity-100"
                          }`}
                        >
                          {chapter.label}
                        </span>
                        <span className="relative flex h-6 w-2.5 items-center justify-center">
                          {isActive ? (
                            <motion.span
                              layoutId="cinema-rail-pill"
                              transition={{
                                type: "spring",
                                stiffness: 260,
                                damping: 26,
                              }}
                              className="h-6 w-2 rounded-full bg-[#FFBC7D] shadow-[0_0_14px_rgba(255,188,125,0.85)]"
                            />
                          ) : (
                            <span className="h-2 w-2 rounded-full bg-white/30 transition-colors duration-200 group-hover:bg-[#FFBC7D]/80" />
                          )}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* ===============================================================
                BOTTOM STAGE BAR: Scroll Invite + Ambient Video Pause/Play
               =============================================================== */}
            <div className="pointer-events-none absolute inset-x-0 bottom-7 z-30 mx-auto flex max-w-7xl items-center justify-between px-12">
              <div className="w-10" aria-hidden="true" />

              <motion.button
                type="button"
                style={{ opacity: scrollInviteOpacity }}
                onClick={() => scrollToChapter(1)}
                tabIndex={activeChapter === 0 ? 0 : -1}
                aria-label="Scroll to journey"
                className={`group inline-flex flex-col items-center gap-1.5 text-xs font-medium tracking-[0.12em] uppercase text-[#D8CEE6]/90 transition-colors hover:text-[#FFBC7D] ${
                  activeChapter === 0 ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <span>Scroll to journey</span>
                <ChevronDown
                  className="h-4 w-4 animate-scroll-cue transition-transform duration-300 group-hover:translate-y-1"
                  strokeWidth={1.5}
                />
              </motion.button>

              <button
                type="button"
                onClick={toggleAmbientVideo}
                aria-label={
                  isVideoPaused ? "Play background video" : "Pause background video"
                }
                title={
                  isVideoPaused ? "Play background video" : "Pause background video"
                }
                className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#18052B]/75 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D]/70 hover:text-[#FFBC7D]"
              >
                {isVideoPaused ? (
                  <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.5} />
                ) : (
                  <Pause className="h-4 w-4" strokeWidth={1.5} />
                )}
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          MOBILE (< lg) & REDUCED-MOTION VERTICALLY FLOWING EDITORIAL CHAPTERS
         ===================================================================== */}
      <div className={useStaticEditorialFlow ? "block" : "lg:hidden"}>
        {/* Chapter 1: Hero */}
        <section className="relative flex min-h-[100dvh] w-full flex-col justify-center overflow-hidden bg-[#18052B] pt-28 pb-16">
          <video
            ref={mobileVideoRef}
            className="absolute inset-0 h-full w-full object-cover"
            src={HERO_CONTENT.videoSrc}
            poster={HERO_CONTENT.posterSrc}
            autoPlay={!prefersReducedMotion}
            muted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
          />
          <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 text-center sm:px-8">
            {/* Cleanly sized 3D Astrolabe or reduced-motion OrbitRings */}
            <div className="mb-4 h-[250px] w-[250px] mix-blend-screen sm:h-[320px] sm:w-[320px]">
              {isDesktopLg === false || useStaticEditorialFlow ? (
                <SplineAstrolabe className="h-full w-full" priority />
              ) : (
                <div className="flex h-full w-full items-center justify-center">
                  <OrbitRings
                    size={280}
                    variant="gold"
                    opacity={0.45}
                    animate={!prefersReducedMotion}
                  />
                </div>
              )}
            </div>

            {/* Circular ILS Emblem */}
            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-[#FFBC7D]/45 bg-[#18052B]/75 p-1.5 sm:h-24 sm:w-24">
              <img
                src={SITE_INFO.brandAssets.logoCircle}
                alt="Integral Life Systems circular emblem"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Main Hero Display Heading — Immediately Visible */}
            {useStaticEditorialFlow ? (
              <h1 className="font-display text-3xl font-normal leading-[1.15] tracking-[0.015em] text-white sm:text-5xl">
                {HERO_CONTENT.headline}
              </h1>
            ) : (
              <p
                role="heading"
                aria-level={1}
                className="font-display text-3xl font-normal leading-[1.15] tracking-[0.015em] text-white sm:text-5xl"
              >
                {HERO_CONTENT.headline}
              </p>
            )}

            <p className="mt-6 max-w-2xl font-sans text-base leading-[1.72] text-[#D8CEE6] sm:text-lg">
              {HERO_CONTENT.subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-3 rounded-full bg-[#F8F7FA] py-2.5 pl-7 pr-2.5 text-sm font-semibold tracking-[0.01em] text-[#18052B] transition-colors duration-300 hover:bg-[#FFBC7D] sm:text-base"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </Link>

              <button
                type="button"
                onClick={(event) => openStoryModal(event.currentTarget)}
                className="group inline-flex items-center gap-3 rounded-full border border-white/35 bg-[#18052B]/65 py-3.5 pl-5 pr-7 text-sm font-medium tracking-[0.01em] text-white transition-colors duration-300 hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[#FFBC7D] transition-colors duration-300 group-hover:border-[#FFBC7D]">
                  <Play
                    className="h-3.5 w-3.5 translate-x-[1px] fill-current"
                    strokeWidth={1.5}
                  />
                </span>
                <span>Watch His Story</span>
              </button>
            </div>
          </div>

          {/* Mobile Ambient Video Control */}
          <div className="relative z-10 mx-auto mt-10 flex w-full max-w-5xl items-center justify-end px-6 sm:px-8">
            <button
              type="button"
              onClick={toggleAmbientVideo}
              aria-label={
                isVideoPaused ? "Play background video" : "Pause background video"
              }
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#18052B]/75 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D]/70 hover:text-[#FFBC7D]"
            >
              {isVideoPaused ? (
                <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.5} />
              ) : (
                <Pause className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </section>

        {/* Chapter 2: Mission */}
        <section
          id={useStaticEditorialFlow ? "mission" : undefined}
          className="relative bg-[#1B072F] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-5xl px-6 sm:px-8">
            <RevealBlock>
              <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl">
                {MISSION_AND_VISION.missionTitle}
              </h2>
              <p className="mt-6 font-serif text-2xl italic leading-[1.35] text-[#D8CEE6] sm:text-3xl">
                &ldquo;{MISSION_AND_VISION.missionStatement}&rdquo;
              </p>
              <figure className="mt-9 overflow-hidden rounded-[22px] border border-white/12 bg-[#18052B]">
                <div className="aspect-[3/2] w-full overflow-hidden">
                  <img
                    src={MISSION_AND_VISION.workshopPhoto}
                    alt={MISSION_AND_VISION.workshopPhotoAlt}
                    className="h-full w-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-xs leading-relaxed text-[#B5A6CA]">
                  Kumu Patrick Scott leading an immersive Huna training in Las Vegas
                </figcaption>
              </figure>
            </RevealBlock>
          </div>
        </section>

        {/* Chapter 3: Four Core Values */}
        <section className="relative bg-[#220C32] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6 sm:px-8">
            <RevealBlock>
              <h2 className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl">
                Our Four Core Values
              </h2>
            </RevealBlock>

            <dl className="mt-10 grid grid-cols-1 border-y border-white/14 sm:grid-cols-2">
              {VALUES.map((value, index) => (
                <div
                  key={value.title}
                  className={`py-8 sm:px-7 ${
                    index % 2 === 0 ? "sm:border-r sm:border-white/14" : ""
                  } ${index < VALUES.length - 1 ? "border-b border-white/14" : ""} ${
                    index === VALUES.length - 2 ? "sm:border-b-0" : ""
                  }`}
                >
                  <dt>
                    <span className="font-display text-2xl font-normal tracking-[0.02em] text-[#FFBC7D] sm:text-3xl">
                      {value.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="mt-3 block h-px w-12 bg-[#FFBC7D]/60"
                    />
                  </dt>
                  <dd className="mt-3.5 font-sans text-base leading-[1.7] text-[#D8CEE6]">
                    {value.description}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Chapter 4: Vision */}
        <section className="relative overflow-hidden bg-[#291342] py-20 sm:py-24">
          <div className="mx-auto max-w-5xl px-6 sm:px-8">
            <RevealBlock>
              <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#18052B]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={HERO_CONTENT.posterSrc}
                    alt="Luminous cosmic night sky reflecting awakened spiritual vision"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <h2 className="mt-10 font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl">
                {MISSION_AND_VISION.visionTitle}
              </h2>

              <p className="mt-6 font-serif text-2xl leading-[1.36] text-white sm:text-3xl">
                {MISSION_AND_VISION.visionStatement}
              </p>

              <p className="mt-5 font-sans text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                {MISSION_AND_VISION.visionHighlight}
              </p>

              <div className="mt-9">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#FFBC7D] py-3 pl-7 pr-3 text-sm font-semibold tracking-[0.01em] text-[#18052B] shadow-[0_0_26px_rgba(255,188,125,0.3)] transition-colors duration-300 hover:bg-white sm:text-base"
                >
                  <span>Meet Dr. Patrick</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </Link>
              </div>
            </RevealBlock>
          </div>
        </section>
      </div>

      {/* =====================================================================
          ACCESSIBLE YOUTUBE STORY LIGHTBOX MODAL (rwnkCzzauIo)
         ===================================================================== */}
      <AnimatePresence>
        {isStoryOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cinema-story-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
            onClick={() => setIsStoryOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#18052B]/92 p-4 sm:p-8"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 0.97, y: 8 }
              }
              transition={{ duration: 0.32, ease: EASE_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#220C32]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <h2
                  id="cinema-story-modal-title"
                  className="font-serif text-xl font-medium text-white sm:text-2xl"
                >
                  {storyVideo.title}
                </h2>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setIsStoryOpen(false)}
                  aria-label="Close video dialog"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#18052B] text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="aspect-video w-full bg-[#18052B]">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${storyVideo.youtubeId}?autoplay=1&rel=0`}
                  title={storyVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-sm text-[#D8CEE6]">
                <p>{storyVideo.description}</p>
                <Link
                  href="/testimonials"
                  onClick={() => setIsStoryOpen(false)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFBC7D] transition-colors hover:text-white"
                >
                  <span>Explore all videos</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
