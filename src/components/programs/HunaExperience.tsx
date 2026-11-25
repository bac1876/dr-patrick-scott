"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flame,
  Maximize2,
  Mountain,
  MoveHorizontal,
  Sparkles,
  Sun,
  Wind,
  X,
} from "lucide-react";
import { HUNA_PROGRAM } from "@/data/programs";
import { SITE_INFO } from "@/data/site";
import {
  EASE_EXPO,
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import { ScrollParallaxImage, TiltSurface } from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { YouTubeVideoFrame } from "@/components/programs/YouTubeVideoFrame";
import {
  StickyChapterDeck,
  type StickyDeckItem,
} from "@/components/KineticShowcases";
import Silk from "@/components/reactbits/Silk";
import LightRays from "@/components/reactbits/LightRays";
import Stack from "@/components/reactbits/Stack";
import CurvedLoop from "@/components/reactbits/CurvedLoop";
import CircularCarousel, {
  type CircularCarouselItem,
} from "@/components/reactbits/CircularCarousel";
import FlowingMenu, {
  type FlowingMenuItem,
} from "@/components/reactbits/FlowingMenu";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import BlurText from "@/components/reactbits/BlurText";

const ELEMENT_ICONS = [Flame, Wind, Droplets, Mountain, Sun] as const;

/** Distinct authentic Hawaiian & Huna photography paired to the 7 sacred practices */
const TOPIC_GALLERY_INDICES = [10, 0, 3, 5, 2, 1, 6] as const;

const LEVEL_DECK_META: Record<
  number,
  { tabLabel: string; subtitle: string; metaNote: string }
> = {
  1: {
    tabLabel: "Level One — Personal Healing",
    subtitle: "9-Day Kona & 7-Day Mainland",
    metaNote: "$2,995 In-Person · $1,995 Virtual",
  },
  2: {
    tabLabel: "Level Two — Awaiku & Others",
    subtitle: "Awaiku Ceremony & 7 Symbols",
    metaNote: "Coming Soon · Waitlist Open",
  },
  3: {
    tabLabel: "Level Three — Environments & Pule",
    subtitle: "Spaces, Communities & Pule",
    metaNote: "2027 · In-Person Only",
  },
};

export function HunaExperience() {
  const prefersReducedMotion = useReducedMotion();

  // Hero 3D Stack current top card index
  const [activeStackIndex, setActiveStackIndex] = useState(0);

  // 3D Curved Carousel current focused index & Lightbox modal state
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxDirection, setLightboxDirection] = useState(0);

  // Five Hawaiian Elements interactive switcher state
  const [activeElementIndex, setActiveElementIndex] = useState(0);

  // 7 Sacred Practices FlowingMenu live reader state
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);

  const heroStackCards = useMemo(
    () =>
      HUNA_PROGRAM.hawaiiHeroStack.map((card) => (
        <figure
          key={card.src}
          className="relative h-full w-full overflow-hidden bg-[#140424]"
        >
          <img
            src={card.src}
            alt={card.alt}
            draggable={false}
            className="h-full w-full object-cover object-[center_22%]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#140424]/92 via-[#140424]/45 to-transparent"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-[#140424]/80 px-5 py-3.5 text-sm font-medium leading-snug text-[#EFE9DF]">
            {card.caption}
          </figcaption>
        </figure>
      )),
    []
  );

  const carouselItems = useMemo<CircularCarouselItem[]>(
    () =>
      HUNA_PROGRAM.hawaiiGallery.map((item) => ({
        src: item.image,
        alt: `${item.title} — ${item.caption}`,
        title: item.title,
        subtitle: item.caption,
      })),
    []
  );

  const flowingMenuItems = useMemo<FlowingMenuItem[]>(
    () =>
      HUNA_PROGRAM.curriculumTopics.map((topic, index) => {
        const galleryIdx = TOPIC_GALLERY_INDICES[index] ?? index;
        const photo = HUNA_PROGRAM.hawaiiGallery[galleryIdx];
        return {
          text: topic.title,
          image: photo?.image,
          marquee: topic.title,
        };
      }),
    []
  );

  const levelDeckItems = useMemo<StickyDeckItem[]>(
    () =>
      HUNA_PROGRAM.levels.map((level) => {
        const meta = LEVEL_DECK_META[level.level] ?? {
          tabLabel: level.title,
          subtitle: level.schedule,
          metaNote: "",
        };
        const highlights: string[] = [
          `Schedule: ${level.schedule}`,
          ...(level.pricing
            ? [
                level.pricing
                  .map((tier) => `${tier.label}: ${tier.price}`)
                  .join(" · "),
              ]
            : []),
          `Prerequisites: ${level.prerequisites}`,
          ...(level.notes ?? []),
        ];
        return {
          id: `huna-level-${level.level}`,
          tabLabel: meta.tabLabel,
          title: level.title,
          subtitle: meta.subtitle,
          description: level.description.join(" "),
          highlights,
          image: level.image,
          imageAlt: level.imageAlt,
          metaNote: meta.metaNote,
          ctaLabel: level.ctaLabel,
          ctaHref: level.ctaUrl,
          external: true,
        };
      }),
    []
  );

  const galleryTotal = HUNA_PROGRAM.hawaiiGallery.length;
  const activeLightboxPhoto =
    lightboxIndex !== null ? HUNA_PROGRAM.hawaiiGallery[lightboxIndex] : null;
  const isLightboxOpen = lightboxIndex !== null;

  const openLightbox = useCallback((index: number) => {
    setLightboxDirection(0);
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const goPrevLightbox = useCallback(() => {
    setLightboxDirection(-1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + galleryTotal) % galleryTotal
    );
  }, [galleryTotal]);

  const goNextLightbox = useCallback(() => {
    setLightboxDirection(1);
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % galleryTotal
    );
  }, [galleryTotal]);

  // Lock body scroll, pause Lenis, and bind Escape / Arrow keys while Lightbox is open
  useEffect(() => {
    if (!isLightboxOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNextLightbox();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, closeLightbox, goPrevLightbox, goNextLightbox]);

  const handleFlowingMenuHover = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const li = (event.target as HTMLElement | null)?.closest("li");
      if (!li || !li.parentElement) return;
      const idx = Array.prototype.indexOf.call(li.parentElement.children, li);
      if (idx >= 0 && idx < HUNA_PROGRAM.curriculumTopics.length) {
        setActiveTopicIndex(idx);
      }
    },
    []
  );

  const handleFlowingMenuFocus = useCallback(
    (event: React.FocusEvent<HTMLDivElement>) => {
      const li = (event.target as HTMLElement | null)?.closest("li");
      if (!li || !li.parentElement) return;
      const idx = Array.prototype.indexOf.call(li.parentElement.children, li);
      if (idx >= 0 && idx < HUNA_PROGRAM.curriculumTopics.length) {
        setActiveTopicIndex(idx);
      }
    },
    []
  );

  const activeElement =
    HUNA_PROGRAM.fiveElements[activeElementIndex] ??
    HUNA_PROGRAM.fiveElements[0];
  const ActiveElementIcon = ELEMENT_ICONS[activeElementIndex] ?? Sun;

  const activeTopic =
    HUNA_PROGRAM.curriculumTopics[activeTopicIndex] ??
    HUNA_PROGRAM.curriculumTopics[0];
  const activeTopicPhoto =
    HUNA_PROGRAM.hawaiiGallery[
      TOPIC_GALLERY_INDICES[activeTopicIndex] ?? 0
    ] ?? HUNA_PROGRAM.hawaiiGallery[0];

  const lightboxSlideOffset = prefersReducedMotion ? 0 : lightboxDirection * 28;

  return (
    <div className="bg-[#18052B] text-white">
      {/* =====================================================================
          1. HAWAIIAN TWILIGHT SANCTUARY HERO (SILK + LIGHTRAYS + 3D STACK)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#140424] pt-32 pb-24 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32">
        {/* Authentic Hawaiian Twilight Wave Photograph + Deep Midnight Scrim */}
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={HUNA_PROGRAM.heroImage}
            alt="Golden twilight light rolling across Pacific waves and volcanic lava rock in Hawaiʻi"
            className="h-full w-full object-cover object-center opacity-40"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(20, 4, 36, 0.78) 0%, rgba(24, 5, 43, 0.56) 46%, rgba(20, 4, 36, 0.96) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(66% 62% at 24% 48%, rgba(20, 4, 36, 0.72) 0%, rgba(24, 5, 43, 0.25) 68%, rgba(20, 4, 36, 0.85) 100%)",
            }}
          />
        </div>

        {/* React Bits Silk Flowing Royal-Amethyst & Warm Gold Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-55 mix-blend-screen"
        >
          <Silk
            color="#3D1C6E"
            sheenColor="#FFBC7D"
            speed={2.2}
            scale={1.3}
            sheen={0.55}
            depth={0.5}
            glow={0.35}
            mouseInteraction
            clickRipple
          />
        </div>

        {/* React Bits Celestial Golden LightRays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
        >
          <LightRays
            raysColor="#FFBC7D"
            raysOrigin="top-center"
            opacity={0.32}
            lightSpread={1.15}
            raysSpeed={0.85}
            followMouse
            mouseInfluence={0.08}
          />
        </div>

        {/* Geometric ILS Orbital Ring Motif */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-40 z-[2] opacity-40"
        >
          <OrbitRings size={680} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Left Column: Ho'omana Title, Poetic Subtitle, BlurText Lead & Magnetic CTAs */}
            <div className="lg:col-span-6">
              <SplitWordReveal
                text={HUNA_PROGRAM.title}
                as="h1"
                immediate
                className="font-display text-5xl font-normal tracking-[0.03em] leading-[1.06] text-white sm:text-6xl lg:text-7xl"
              />

              <RevealBlock immediate delay={0.14} className="mt-5">
                <p className="font-serif text-2xl italic leading-snug text-[#FFBC7D] sm:text-3xl">
                  Ho&apos;omana — {HUNA_PROGRAM.subtitle}
                </p>
              </RevealBlock>

              <div className="mt-6 max-w-xl">
                <BlurText
                  text={`${HUNA_PROGRAM.lead} Originally called Ho'omana — Ho'o meaning to make, and Mana referring to life's sacred energy (Ki, Chi, Shakti) — Huna is a 28th-generation system of empowerment, healing power, and spiritual elevation.`}
                  animateBy="words"
                  effect="blur"
                  trigger="load"
                  delay={18}
                  stepDuration={0.3}
                  blur={6}
                  distance={14}
                  className="text-base leading-[1.78] text-[#D8CEE6] sm:text-lg"
                />
              </div>

              <RevealBlock
                immediate
                delay={0.3}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                  <StarBorder
                    as="a"
                    href="#huna-levels"
                    color="#FFBC7D"
                    trailColor="#5B46E8"
                    duration={5}
                    thickness={1.25}
                    radius={999}
                    hover="lap"
                    sparkle
                    backgroundColor="#FFFFFF"
                    textColor="#18052B"
                    borderColor="rgba(255, 188, 125, 0.45)"
                    className="group gap-3 !py-3 !pl-6 !pr-2.5 text-sm font-semibold transition-colors hover:bg-[#FFBC7D] sm:text-base"
                  >
                    <span>Explore Levels 1–3</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                      <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </StarBorder>
                </Magnet>

                <Magnet padding={36} magnetStrength={4.5} maxOffset={7} scale={1.02}>
                  <a
                    href={HUNA_PROGRAM.waitlistFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
                  >
                    <span>Join Huna Waitlist</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </Magnet>
              </RevealBlock>
            </div>

            {/* Right Column: Interactive Draggable & Auto-Cycling 3D Hawaiian Photo Card Stack */}
            <RevealBlock immediate delay={0.18} className="lg:col-span-6">
              <div className="mx-auto w-full max-w-[540px] px-2 sm:px-5">
                <div className="relative h-[400px] w-full sm:h-[460px]">
                  <Stack
                    cards={heroStackCards}
                    layout="fan"
                    visible={4}
                    spread={0.52}
                    depth={0.5}
                    radius={26}
                    shadow
                    tilt={22}
                    threshold={80}
                    sendToBackOnClick
                    autoplay
                    autoplayDelay={4200}
                    pauseOnHover
                    onChange={(idx) => setActiveStackIndex(idx)}
                  />
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-[#D8CEE6] sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <MoveHorizontal
                      className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                      strokeWidth={1.75}
                    />
                    <span>Drag, flick, or click a card to cycle Hawaiian moments</span>
                  </span>
                  <span className="tabular-nums font-medium text-[#FFBC7D]">
                    {String(activeStackIndex + 1).padStart(2, "0")} /{" "}
                    {String(HUNA_PROGRAM.hawaiiHeroStack.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* =====================================================================
          2. CURVED HAWAIIAN WAVE RIBBON (CURVEDLOOP)
      ===================================================================== */}
      <section
        aria-label="Hawaiian Ho'omana lineage principles"
        className="relative overflow-hidden border-y border-white/10 bg-[#140424] py-4 sm:py-6 [&>div]:!min-h-0"
      >
        <CurvedLoop
          shape="wave"
          curveAmount={70}
          speed={1.2}
          scrollBoost={2.4}
          interactive
          color="#FFBC7D"
          separator="✦"
          edgeFade={0.12}
          fontSize={52}
          fontWeight={500}
          letterSpacing={4}
          className="font-serif"
          marqueeText="HO'OMANA ✦ ALOHA ✦ MANA ✦ PONO ✦ HO'O KU'U ✦ HO'OPONOPONO ✦ KONA HAWAIʻI"
        />
      </section>

      {/* =====================================================================
          3. 3D CURVED HAWAIIAN PHOTO CAROUSEL + FULLSCREEN LIGHTBOX
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#140424] py-20 text-white sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SplitWordReveal
                text="The Living Spirit of Hawaiʻi & Huna"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.12] text-white sm:text-5xl"
              />
              <RevealBlock delay={0.1} className="mt-4">
                <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                  Twelve authentic moments from Kumu Dr. Patrick Scott&apos;s
                  Hawaiian lineage — volcanic coastlines, ipu heke drumming,
                  ti-leaf hoʻokupu ceremonies, hula, and the Kona ohana. Drag to
                  glide or click any photograph to inspect fullscreen.
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.14} className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => openLightbox(carouselIndex)}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFBC7D]/35 px-4 py-2 text-sm font-medium text-[#FFBC7D] transition-colors hover:border-[#FFBC7D] hover:bg-[#FFBC7D] hover:text-[#18052B]"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                <span>Inspect Fullscreen</span>
              </button>

              <Link
                href="/media"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#D8CEE6] underline transition-colors hover:text-[#FFBC7D]"
              >
                <span>Complete Photo Archive</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </RevealBlock>
          </div>
        </div>

        {/* Full-Width 3D Cylindrical Gallery Stage */}
        <div className="mt-10 h-[440px] w-full sm:mt-12 sm:h-[510px] lg:h-[560px]">
          <CircularCarousel
            items={carouselItems}
            preset="cylinder"
            intro="rise"
            cardWidth={270}
            aspectRatio={4 / 3}
            gap={26}
            autoplay="drift"
            speed={38}
            draggable
            momentum={0.93}
            pauseOnHover
            focusOnClick
            parallax={0.3}
            cornerRadius={16}
            captions
            fadeColor="#140424"
            onChange={(idx) => setCarouselIndex(idx)}
            onItemClick={(_, idx) => openLightbox(idx)}
          />
        </div>
      </section>

      {/* =====================================================================
          4. "MORE ABOUT HUNA" PHILOSOPHY — FIVE ELEMENTS + BE · DO · HAVE
             + SIX AREAS OF LIFE (ALABASTER EDITORIAL BAND)
      ===================================================================== */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <SplitWordReveal
                text={HUNA_PROGRAM.philosophy.heading}
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
              />

              <RevealBlock delay={0.1} className="mt-6">
                <p className="max-w-[68ch] text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                  {HUNA_PROGRAM.philosophy.notAReligion}
                </p>
              </RevealBlock>

              {/* Be -> Do -> Have Progression */}
              <div className="mt-10 divide-y divide-[#18052B]/12 border-y border-[#18052B]/12">
                {HUNA_PROGRAM.philosophy.beDoHave.map((insight, index) => (
                  <RevealBlock key={index} delay={0.07 * index} className="py-5">
                    <p
                      className={
                        index === 1
                          ? "font-serif text-2xl italic leading-snug text-[#18052B] sm:text-[1.75rem]"
                          : "max-w-[68ch] text-base leading-[1.75] text-[#4A3D5C]"
                      }
                    >
                      {insight}
                    </p>
                  </RevealBlock>
                ))}
              </div>

              {/* Interactive Five Hawaiian Elements Switcher */}
              <RevealBlock delay={0.16} className="mt-12">
                <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                  The Five Hawaiian Elements
                </h3>

                <div
                  role="tablist"
                  aria-label="Five Hawaiian Elements"
                  className="mt-5 flex flex-wrap gap-2.5"
                >
                  {HUNA_PROGRAM.fiveElements.map((element, idx) => {
                    const isSelected = idx === activeElementIndex;
                    const Icon = ELEMENT_ICONS[idx] ?? Sun;
                    return (
                      <button
                        key={element.hawaiian}
                        type="button"
                        role="tab"
                        id={`huna-element-tab-${idx}`}
                        aria-selected={isSelected}
                        aria-controls="huna-element-panel"
                        onClick={() => setActiveElementIndex(idx)}
                        className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200 ${
                          isSelected
                            ? "text-white"
                            : "border border-[#18052B]/14 bg-white text-[#18052B] hover:border-[#18052B]/40"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="huna-element-pill"
                            aria-hidden="true"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0.1 }
                                : { type: "spring", stiffness: 380, damping: 32 }
                            }
                            className="pointer-events-none absolute inset-0 rounded-full bg-[#18052B]"
                          />
                        )}
                        <Icon
                          className={`relative z-10 h-4 w-4 shrink-0 ${
                            isSelected ? "text-[#FFBC7D]" : "text-[#68587D]"
                          }`}
                          strokeWidth={1.75}
                        />
                        <span className="relative z-10 font-serif text-base font-medium">
                          {element.hawaiian}
                        </span>
                        <span
                          className={`relative z-10 text-xs ${
                            isSelected ? "text-[#D8CEE6]" : "text-[#68587D]"
                          }`}
                        >
                          {element.english}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div
                  id="huna-element-panel"
                  role="tabpanel"
                  aria-labelledby={`huna-element-tab-${activeElementIndex}`}
                  className="mt-5 rounded-2xl border border-[#18052B]/12 bg-white p-6 sm:p-7"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeElement.hawaiian}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 8 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: -6 }
                      }
                      transition={{ duration: 0.24, ease: EASE_EXPO }}
                      className="flex items-start gap-4"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D]">
                        <ActiveElementIcon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div>
                        <p className="font-serif text-2xl font-medium text-[#18052B]">
                          {activeElement.hawaiian}{" "}
                          <span className="font-serif text-lg italic text-[#68587D]">
                            — {activeElement.english}
                          </span>
                        </p>
                        <p className="mt-2 text-base leading-[1.7] text-[#4A3D5C]">
                          {activeElement.essence}
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </RevealBlock>

              {/* Six Areas of Life */}
              <RevealBlock delay={0.2} className="mt-12">
                <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                  Empowerment Across the Six Areas of Life
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {HUNA_PROGRAM.sixLifeAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#18052B]/14 bg-white px-4 py-2 text-sm font-medium text-[#18052B]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </RevealBlock>

              {/* 7 Core Components of Study */}
              <RevealBlock delay={0.24} className="mt-12">
                <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                  Core Components of the Study
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {HUNA_PROGRAM.components.map((component) => (
                    <li
                      key={component}
                      className="flex items-start gap-3 text-base leading-[1.68] text-[#4A3D5C]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#301A50]"
                        strokeWidth={1.75}
                      />
                      <span>{component}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
            </div>

            {/* Right Visual Column: Honi Sunset + Pono Teaching Video + Hula Floral Lei */}
            <div className="space-y-8 lg:col-span-5">
              <RevealBlock>
                <TiltSurface maxTilt={3.5} lift={4} className="rounded-2xl">
                  <ScrollParallaxImage
                    src="/assets/images/huna-hawaii-honi-sunset.png"
                    alt="Traditional Hawaiian honi forehead-to-forehead greeting along the rocky ocean shoreline at sunset"
                    speed={16}
                    className="aspect-[4/3] w-full rounded-2xl bg-[#220C32]"
                  />
                </TiltSurface>
                <p className="mt-3 text-sm leading-relaxed text-[#68587D]">
                  Honi — sharing the sacred breath of life (Hā) along the
                  Hawaiian ocean shoreline at sunset.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.1}>
                <YouTubeVideoFrame
                  youtubeId={HUNA_PROGRAM.videos.hunaShortYoutubeId}
                  title="Hawaiian Word of the Day: Pono — Dr. Patrick Scott"
                  caption="Hawaiian Word of the Day: Pono — Kumu Dr. Patrick Scott shares how ancient Hawaiian wisdom transforms daily life."
                  variant="light"
                />
              </RevealBlock>

              <RevealBlock delay={0.16}>
                <TiltSurface maxTilt={3.5} lift={4} className="rounded-2xl">
                  <ScrollParallaxImage
                    src="/assets/images/huna-hawaii-hula-lei.jpg"
                    alt="Hawaiian hula movement wearing a vibrant orange and gold floral lei poʻo against tropical foliage"
                    speed={16}
                    imgClassName="object-[center_20%]"
                    className="aspect-[4/3] w-full rounded-2xl bg-[#220C32]"
                  />
                </TiltSurface>
                <p className="mt-3 text-sm leading-relaxed text-[#68587D]">
                  Kona immersions weave hula, lei making, drumming, and chanting
                  with practical daily empowerment across Kona, San Diego, Las
                  Vegas, and virtual cohorts.
                </p>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          5. 7 SACRED PRACTICES WITHIN THE LINEAGE — REACT BITS FLOWINGMENU
      ===================================================================== */}
      <section className="bg-[#220C32] py-20 text-white sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text="Sacred Practices Within the Lineage"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Experiential initiations, preserved Hawaiian chants, elemental
                alignment, and profound clearing techniques woven across the
                training. Hover or select any practice below to explore its
                teaching.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Full-Width Interactive FlowingMenu */}
        <div
          className="mt-12 h-[520px] w-full border-y border-white/14 sm:h-[590px] lg:h-[630px]"
          onMouseOver={handleFlowingMenuHover}
          onFocusCapture={handleFlowingMenuFocus}
        >
          <FlowingMenu
            items={flowingMenuItems}
            bgColor="#220C32"
            textColor="#FFFFFF"
            marqueeBgColor="#FFBC7D"
            marqueeTextColor="#18052B"
            borderColor="rgba(255,255,255,0.14)"
            direction="alternate"
            speed={15}
            imageShape="pill"
            showIndex={false}
            showArrow
            activeIndex={activeTopicIndex}
            onItemClick={(_, idx) => setActiveTopicIndex(idx)}
            ariaLabel="Sacred Practices Within the Huna Lineage"
            className="font-serif"
          />
        </div>

        {/* Live Detail Reader Panel for the Active Sacred Practice */}
        <div className="mx-auto mt-10 max-w-7xl px-6 sm:px-8 lg:px-12">
          <div
            aria-live="polite"
            className="rounded-2xl border border-[#FFBC7D]/25 bg-[#18052B] p-6 sm:p-9"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTopic.title}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                }
                transition={{ duration: 0.28, ease: EASE_EXPO }}
                className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#220C32]">
                    <img
                      src={activeTopicPhoto.image}
                      alt={`${activeTopic.title} — ${activeTopicPhoto.caption}`}
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium text-[#FFBC7D] sm:text-3xl">
                      {activeTopic.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Previous sacred practice"
                        onClick={() =>
                          setActiveTopicIndex(
                            (prev) =>
                              (prev - 1 + HUNA_PROGRAM.curriculumTopics.length) %
                              HUNA_PROGRAM.curriculumTopics.length
                          )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                      >
                        <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                      <span className="tabular-nums px-1 text-xs font-medium text-[#D8CEE6]">
                        {activeTopicIndex + 1} /{" "}
                        {HUNA_PROGRAM.curriculumTopics.length}
                      </span>
                      <button
                        type="button"
                        aria-label="Next sacred practice"
                        onClick={() =>
                          setActiveTopicIndex(
                            (prev) =>
                              (prev + 1) % HUNA_PROGRAM.curriculumTopics.length
                          )
                        }
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/18 text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                      >
                        <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>

                  <p className="mt-4 max-w-[68ch] text-base leading-[1.78] text-[#E2D8EE] sm:text-lg">
                    {activeTopic.description}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* =====================================================================
          6. HUNA LEVELS 1, 2 & 3 — MOTIONSITES STICKYCHAPTERDECK
      ===================================================================== */}
      <div id="huna-levels" className="scroll-mt-20">
        <StickyChapterDeck
          heading="Huna Levels One, Two & Three"
          subheading="Each level builds cleanly on the last — moving from personal clearing and empowerment in Level 1, to working with others and receiving Awaiku in Level 2, to transforming environments, communities, and pule in Level 3."
          items={levelDeckItems}
        />
      </div>

      {/* =====================================================================
          7. OFFICIAL HUNA WAITLIST INVITATION (SPOTLIGHTCARD + MAGNET + STARBORDER)
      ===================================================================== */}
      <section className="relative overflow-hidden bg-[#18052B] py-20 text-white sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-44 -left-44 opacity-30"
        >
          <OrbitRings size={560} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <RevealBlock>
            <SpotlightCard
              theme="dark"
              spotlightColor="#FFBC7D"
              intensity={0.14}
              borderGlow={0.62}
              proximity={110}
              style={
                {
                  "--spotlight-card-surface": "#220C32",
                  "--spotlight-card-border": "rgba(255, 255, 255, 0.14)",
                  "--spotlight-card-shadow": "none",
                } as React.CSSProperties
              }
              className="flex flex-col items-start justify-between gap-8 !rounded-2xl !p-8 sm:!p-12 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <h2 className="font-serif text-3xl font-medium text-white sm:text-4xl">
                  Reserve Your Place on the Huna Waitlist
                </h2>
                <p className="mt-3 text-base leading-[1.75] text-[#D8CEE6]">
                  Receive early notification for upcoming Kona, Mainland, and
                  virtual Huna Levels 1–3 cohorts, hotel room block details, and
                  group enrollment promo codes ({SITE_INFO.email}).
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-5">
                <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                  <StarBorder
                    as="a"
                    href={HUNA_PROGRAM.waitlistFormUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="#FFBC7D"
                    trailColor="#5B46E8"
                    duration={5.2}
                    thickness={1.3}
                    radius={999}
                    hover="lap"
                    sparkle
                    backgroundColor="#FFFFFF"
                    textColor="#18052B"
                    borderColor="rgba(255, 188, 125, 0.45)"
                    className="group gap-3 !py-3.5 !pl-7 !pr-3 text-sm font-semibold transition-colors hover:bg-[#FFBC7D] sm:text-base"
                  >
                    <Sparkles className="h-4 w-4" strokeWidth={1.75} />
                    <span>Open Official Huna Waitlist</span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </StarBorder>
                </Magnet>

                <Link
                  href="/contact"
                  className="text-sm font-medium text-[#D8CEE6] underline transition-colors hover:text-[#FFBC7D]"
                >
                  Group Discounts &amp; Questions
                </Link>
              </div>
            </SpotlightCard>
          </RevealBlock>
        </div>
      </section>

      {/* =====================================================================
          ACCESSIBLE FULLSCREEN HAWAIIAN GALLERY LIGHTBOX MODAL
      ===================================================================== */}
      <AnimatePresence>
        {activeLightboxPhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeLightboxPhoto.title} — Photograph ${lightboxIndex + 1} of ${galleryTotal}`}
            data-lenis-prevent
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#140424]/96"
            onClick={closeLightbox}
          >
            {/* Top Bar */}
            <div
              className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-4 sm:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="tabular-nums shrink-0 rounded-full border border-[#FFBC7D]/40 bg-[#220C32] px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#FFBC7D]">
                  {lightboxIndex + 1} / {galleryTotal}
                </span>
                <div className="min-w-0">
                  <p className="truncate font-serif text-lg font-medium text-white">
                    {activeLightboxPhoto.title}
                  </p>
                  <p className="truncate text-xs text-[#D8CEE6] sm:text-sm">
                    {activeLightboxPhoto.caption}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Center Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrevLightbox();
                }}
                aria-label="Previous Hawaiian photograph"
                className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
              </button>

              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeLightboxPhoto.image}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: lightboxSlideOffset }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -lightboxSlideOffset }
                  }
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-full max-w-5xl flex-col items-center"
                >
                  <img
                    src={activeLightboxPhoto.image}
                    alt={`${activeLightboxPhoto.title} — ${activeLightboxPhoto.caption}`}
                    className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain"
                  />
                  <figcaption className="mt-4 text-center text-sm text-[#D8CEE6]">
                    {activeLightboxPhoto.caption}
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNextLightbox();
                }}
                aria-label="Next Hawaiian photograph"
                className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
