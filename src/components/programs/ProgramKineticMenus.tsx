"use client";

import React from "react";
import { useRouter } from "next/navigation";
import type { ProgramCard } from "@/data/programs";
import type { CoachingOffering } from "@/data/work-with-me";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import FlowingMenu, {
  type FlowingMenuItem,
} from "@/components/reactbits/FlowingMenu";
import CurvedLoop from "@/components/reactbits/CurvedLoop";
import {
  ScrollPhotoMarquee,
  StickyChapterDeck,
  type MarqueePhotoItem,
  type StickyDeckItem,
} from "@/components/KineticShowcases";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";

/* =========================================================================
   1. KineticMarqueeRibbon
   Scroll-velocity reactive gold display ribbon — crisp, restrained,
   draggable, and edge-feathered across midnight/aubergine bands.
   ========================================================================= */
export interface KineticMarqueeRibbonProps {
  texts: string[];
  velocity?: number;
  fontSize?: string;
  color?: string;
  ariaLabel?: string;
  surface?: "obsidian" | "midnight" | "aubergine";
  className?: string;
}

const RIBBON_SURFACE_CLASSES = {
  obsidian: "bg-[#140424]",
  midnight: "bg-[#18052B]",
  aubergine: "bg-[#220C32]",
} as const;

export function KineticMarqueeRibbon({
  texts,
  velocity = 44,
  fontSize = "clamp(1.05rem, 1.85vw, 1.5rem)",
  color = "#FFBC7D",
  ariaLabel = "Highlights ribbon",
  surface = "obsidian",
  className = "",
}: KineticMarqueeRibbonProps) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`relative overflow-hidden border-y border-[#FFBC7D]/18 py-4 sm:py-5 ${RIBBON_SURFACE_CLASSES[surface]} ${className}`}
    >
      <ScrollVelocity
        texts={texts}
        velocity={velocity}
        fontSize={fontSize}
        fontWeight={400}
        color={color}
        fadeEdges
        pauseOnHover
        draggable
        numCopies={6}
        damping={55}
        stiffness={320}
        parallaxClassName="py-1"
        scrollerStyle={{
          fontFamily: "var(--font-display), Georgia, serif",
          fontWeight: 400,
          letterSpacing: "0.14em",
          filter: "none",
          lineHeight: 1.35,
        }}
        className="px-2"
      />
    </div>
  );
}

/* =========================================================================
   2. OnlineProgramsFlowingMenu ("Quick Pathway Explorer")
   Interactive React Bits FlowingMenu showcasing all 6 online programs with
   real imagery pills and direct Next.js navigation.
   ========================================================================= */
const PROGRAM_ROW_CONFIG: Record<
  string,
  { label?: string; meta: string; marquee?: string }
> = {
  "chakra-clearing-meditation": {
    meta: "$27 One-Time",
    marquee: "Chakra Clearing Meditation · 19-Minute Mana-Infused Audio",
  },
  "hoo-kuu": {
    meta: "From $97/mo",
    marquee: "Live Ho'o Ku'u · Confidential Monthly Zoom Release",
  },
  huna: {
    meta: "Levels 1–3",
    marquee: "Huna (Levels 1, 2 & 3) · 28th-Generation Hawaiian Lineage",
  },
  stfu: {
    meta: "3-Day Weekend",
    marquee: "STFU! & Realm Travels · Portland & Live via Zoom",
  },
  "integral-life-master-class": {
    meta: "$200/mo · 6-Mo Plan",
    marquee: "Integral Life Master Class · Advanced Practitioner Zoom Series",
  },
  "psychic-development-recording": {
    label: "Psychic Development",
    meta: "On-Demand",
    marquee: "Psychic Development Workshop Recording · Potent Energy Transmission",
  },
};

export function OnlineProgramsFlowingMenu({
  programs,
}: {
  programs: readonly ProgramCard[];
}) {
  const router = useRouter();

  const items: FlowingMenuItem[] = programs.map((program) => {
    const config = PROGRAM_ROW_CONFIG[program.id];
    return {
      text: config?.label ?? program.title,
      link: program.href,
      image: program.image,
      meta: config?.meta ?? program.priceSummary,
      marquee: config?.marquee ?? `${program.title} · ${program.priceSummary}`,
    };
  });

  return (
    <section
      aria-label="Quick Pathway Explorer"
      className="bg-[#220C32] py-20 text-white sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Quick Pathway Explorer"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Hover across all six transformational pathways to preview each
                offering, or select any row to step directly into its full
                curriculum and registration details.
              </p>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.14} className="shrink-0">
            <a
              href="#programs-showcase"
              className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] underline transition-colors hover:text-white"
            >
              Filter &amp; Compare All Programs Below
            </a>
          </RevealBlock>
        </div>

        <div className="h-[396px] w-full overflow-hidden rounded-[26px] border border-[#FFBC7D]/22 bg-[#220C32] sm:h-[492px] lg:h-[564px]">
          <FlowingMenu
            items={items}
            imageShape="pill"
            marqueeBgColor="#FFBC7D"
            marqueeTextColor="#18052B"
            bgColor="#220C32"
            textColor="#FFFFFF"
            borderColor="rgba(255, 188, 125, 0.16)"
            showIndex={false}
            showArrow
            direction="alternate"
            align="left"
            speed={54}
            ariaLabel="Quick Pathway Explorer"
            className="font-serif"
            onItemClick={(item, _index, event) => {
              if (!item.link) return;
              if (item.link.startsWith("/")) {
                if (
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey ||
                  event.button !== 0
                ) {
                  return;
                }
                event.preventDefault();
                router.push(item.link);
              } else if (item.link.startsWith("http")) {
                event.preventDefault();
                window.open(item.link, "_blank", "noopener,noreferrer");
              }
            }}
          />
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   3. LiveEventsRoomMarquee ("Inside the Live Rooms")
   MotionSites ScrollPhotoMarquee showcasing 12 distinct real event photos.
   ========================================================================= */
const LIVE_ROOMS_ROW_ONE: MarqueePhotoItem[] = [
  {
    src: "/assets/images/mosaic-01-huna-233.jpg",
    alt: "Kumu Patrick Scott guiding a live Huna training session",
    caption: "Huna Immersion · Energy Activation",
  },
  {
    src: "/assets/images/mosaic-04-april-0008.jpg",
    alt: "Realm Travels and STFU! San Diego April 2026 gathering",
    caption: "San Diego · Realm Travels & STFU!",
  },
  {
    src: "/assets/images/huna-kona-055.jpg",
    alt: "Huna students gathered together in Kona, Hawaiʻi",
    caption: "Kona, Hawaiʻi · Lineage Gathering",
  },
  {
    src: "/assets/images/mosaic-08-stfu-147.jpg",
    alt: "Dr. Patrick Scott speaking from stage during a live STFU! workshop",
    caption: "Live Stage · Awakening Intuition",
  },
  {
    src: "/assets/images/huna-l2-vegas-169.jpg",
    alt: "Huna Level 2 Las Vegas room filled with engaged practitioners",
    caption: "Las Vegas · Huna Level 2",
  },
  {
    src: "/assets/images/mosaic-18-jan-0035.jpg",
    alt: "Intimate evening Realm Travels session in San Diego",
    caption: "Evening Room · Realm Travels",
  },
];

const LIVE_ROOMS_ROW_TWO: MarqueePhotoItem[] = [
  {
    src: "/assets/images/huna-ceremony-2248.jpg",
    alt: "Sacred Huna ceremony and Hawaiian lei blessing",
    caption: "Huna Ceremony · Lei Blessing",
  },
  {
    src: "/assets/images/mosaic-05-april-0038.jpg",
    alt: "Participants connecting during April 2026 STFU! San Diego",
    caption: "San Diego · Community Connection",
  },
  {
    src: "/assets/images/huna-oct-2026-01.jpg",
    alt: "October 2026 Huna Level 1 & 2 training room in San Diego",
    caption: "San Diego · Huna Levels 1 & 2",
  },
  {
    src: "/assets/images/mosaic-13-april-0040.jpg",
    alt: "Dr. Patrick Scott teaching during an evening Realm Travels immersion",
    caption: "Live Teaching · Deep Release",
  },
  {
    src: "/assets/images/huna-l3-sd-group.jpg",
    alt: "Huna Level 3 San Diego practitioner cohort celebrating together",
    caption: "San Diego · Huna Level 3 Ohana",
  },
  {
    src: "/assets/images/stfu-april-0045.jpg",
    alt: "Students sharing breakthroughs at the STFU! live weekend",
    caption: "3-Day Immersion · Breakthroughs",
  },
];

export function LiveEventsRoomMarquee() {
  return (
    <ScrollPhotoMarquee
      heading="Inside the Live Rooms"
      subheading="Warmth, ceremony, and real transformation from our Huna immersions, STFU! workshops, and Realm Travels rooms across Hawaiʻi, San Diego, and Las Vegas."
      rowOne={LIVE_ROOMS_ROW_ONE}
      rowTwo={LIVE_ROOMS_ROW_TWO}
      theme="dark"
      className="border-t border-white/10"
    />
  );
}

/* =========================================================================
   4. PrivateCoachingDeck ("Three Ways to Work Privately")
   MotionSites StickyChapterDeck rendering COACHING_OFFERINGS with layered
   scroll-driven embossed cards, highlights, real photos, and /contact CTAs.
   ========================================================================= */
const COACHING_TAB_LABELS: Record<string, string> = {
  "individual-transformation": "Individual Transformation",
  "breakthrough-sessions": "1.5-Day Breakthrough",
  "executive-coaching": "Executive Coaching",
};

export function PrivateCoachingDeck({
  offerings,
}: {
  offerings: readonly CoachingOffering[];
}) {
  const items: StickyDeckItem[] = offerings.map((offering) => ({
    id: offering.id,
    tabLabel: COACHING_TAB_LABELS[offering.id] ?? offering.title,
    title: offering.title,
    subtitle: offering.tagline,
    description: offering.description,
    highlights: offering.highlights,
    image: offering.image,
    imageAlt: offering.imageAlt,
    metaNote: offering.duration,
    ctaLabel: offering.ctaLabel,
    ctaHref: offering.ctaHref,
  }));

  return (
    <div id="offerings" className="scroll-mt-16">
      <StickyChapterDeck
        heading="Three Ways to Work Privately"
        subheading="Every private engagement weaves 35+ years of clinical psychology and executive strategy with 28th-generation Hawaiian energy work and intuitive guidance — tailored precisely to your season of life."
        items={items}
      />
    </div>
  );
}

/* =========================================================================
   5. ChakraWaveLoop
   Midnight-violet React Bits CurvedLoop flowing across the 7 Sanskrit
   energy centers right above the Resonance Chamber.
   ========================================================================= */
export function ChakraWaveLoop() {
  return (
    <div
      role="region"
      aria-label="Seven Sanskrit chakra centers wave"
      className="relative overflow-hidden border-y border-[#FFBC7D]/18 bg-[#140424] py-4 sm:py-6 [&>div]:!min-h-0 [&>div]:py-1"
    >
      <CurvedLoop
        shape="wave"
        curveAmount={60}
        speed={1.0}
        scrollBoost={2.2}
        interactive
        color="#FFBC7D"
        separator="✦"
        separatorColor="#FFBC7D"
        marqueeText="MULADHARA ✦ SVADHISTHANA ✦ MANIPURA ✦ ANAHATA ✦ VISHUDDHA ✦ AJNA ✦ SAHASRARA"
        fontSize={42}
        fontWeight={500}
        letterSpacing={5}
        edgeFade={0.22}
        className="font-display"
      />
    </div>
  );
}
