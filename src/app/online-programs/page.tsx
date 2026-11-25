import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ONLINE_PROGRAMS_HERO, PROGRAMS_OVERVIEW } from "@/data/programs";
import { NEWSLETTER_CONTENT } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { AmbientManaCanvas } from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import { YouTubeVideoFrame } from "@/components/programs/YouTubeVideoFrame";
import { ProgramFilterShowcase } from "@/components/programs/ProgramFilterShowcase";
import {
  KineticMarqueeRibbon,
  OnlineProgramsFlowingMenu,
} from "@/components/programs/ProgramKineticMenus";
import LightRays from "@/components/reactbits/LightRays";

export const metadata: Metadata = {
  title: "Online Programs — Learn With Me",
  description:
    "Explore Dr. Patrick Scott's transformational online programs: Chakra Clearing Meditation, Live Ho'o Ku'u, Huna Levels 1–3, STFU! & Realm Travels, Integral Life Master Class, and Psychic Development.",
};

export default function OnlineProgramsPage() {
  return (
    <div className="bg-[#18052B] text-white">
      {/* Hero Band */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-28 lg:pt-44 lg:pb-32">
        <AmbientManaCanvas
          accentHex="#9d6bff"
          secondaryHex="#FFBC7D"
          density="medium"
          className="z-[1]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[2]"
        >
          <LightRays
            raysColor="#FFBC7D"
            raysOrigin="top-center"
            opacity={0.36}
            lightSpread={1.1}
            raysSpeed={0.85}
            mouseInfluence={0.14}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-40 z-[1] opacity-50"
        >
          <OrbitRings size={680} variant="light" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-48 z-[1] opacity-30"
        >
          <OrbitRings size={560} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Heading & Invitation */}
            <div className="lg:col-span-6">
              <SplitWordReveal
                text={ONLINE_PROGRAMS_HERO.heading}
                as="h1"
                immediate
                className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
              />

              <RevealBlock immediate delay={0.18} className="mt-7">
                <p className="max-w-xl text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                  {ONLINE_PROGRAMS_HERO.subtitle}
                </p>
              </RevealBlock>

              <RevealBlock
                immediate
                delay={0.28}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <a
                  href="#programs-showcase"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
                >
                  <span>Browse All Programs</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </a>

                <Link
                  href={ONLINE_PROGRAMS_HERO.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
                >
                  <span>{ONLINE_PROGRAMS_HERO.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </RevealBlock>
            </div>

            {/* Right: Framed Intro Video */}
            <RevealBlock immediate delay={0.22} className="lg:col-span-6">
              <YouTubeVideoFrame
                youtubeId={ONLINE_PROGRAMS_HERO.youtubeId}
                title="Learn With Dr. Patrick Scott — Online Programs Overview"
                caption="An introduction to Dr. Patrick Scott's guided online pathways and energetic transmissions."
                variant="dark"
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed Pathways Velocity Ribbon */}
      <KineticMarqueeRibbon
        texts={[
          "CHAKRA CLEARING · HO'O KU'U · HUNA LEVELS 1–3 · ",
          "STFU! & REALM TRAVELS · INTEGRAL LIFE MASTER CLASS · PSYCHIC DEVELOPMENT · ",
        ]}
        velocity={48}
        fontSize="clamp(1.25rem,2.4vw,2rem)"
        color="#FFBC7D"
        ariaLabel="Dr. Patrick Scott online programs"
      />

      {/* Interactive FlowingMenu Quick Pathway Explorer */}
      <OnlineProgramsFlowingMenu programs={PROGRAMS_OVERVIEW} />

      {/* Editorial Asymmetric Interactive Program Showcase */}
      <section
        id="programs-showcase"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text="Six Pathways of Practice & Awakening"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg">
                From a 19-minute daily Mana-infused meditation to 28th-generation
                Hawaiian Huna immersions and ongoing advanced practitioner master
                classes, each offering meets you directly where you are.
              </p>
            </RevealBlock>
          </div>

          <ProgramFilterShowcase programs={PROGRAMS_OVERVIEW} />
        </div>
      </section>

      {/* Community Newsletter */}
      <NewsletterSection
        imageSrc={NEWSLETTER_CONTENT.image}
        imageAlt={NEWSLETTER_CONTENT.imageAlt}
        title={NEWSLETTER_CONTENT.heading}
        description={NEWSLETTER_CONTENT.description}
        eliteFormUrl={NEWSLETTER_CONTENT.elite360FormUrl}
        variant="dark"
      />
    </div>
  );
}
