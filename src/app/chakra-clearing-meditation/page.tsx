import type { Metadata } from "next";
import { ArrowUpRight, Check, Compass, Sparkles } from "lucide-react";
import { CHAKRA_PROGRAM } from "@/data/programs";
import { NEWSLETTER_CONTENT } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import { YouTubeVideoFrame } from "@/components/programs/YouTubeVideoFrame";
import { ChakraExplorer } from "@/components/programs/ChakraExplorer";
import { ChakraWaveLoop } from "@/components/programs/ProgramKineticMenus";
import Magnet from "@/components/reactbits/Magnet";
import StarBorder from "@/components/reactbits/StarBorder";
import BlurText from "@/components/reactbits/BlurText";
import LightRays from "@/components/reactbits/LightRays";

export const metadata: Metadata = {
  title: "Chakra Clearing Meditation",
  description:
    "A Mana-infused 19-minute daily healing meditation and Fast Start PDF by Dr. Patrick Scott combining Hawaiian Huna chanting, hypnosis, and visualization to clear manifestation blocks across all 7 chakras ($27).",
};

export default function ChakraClearingMeditationPage() {
  return (
    <div className="bg-[#18052B] text-white">
      {/* Atmospheric Hero Band */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-44 lg:pb-36">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={CHAKRA_PROGRAM.heroImage}
            alt="Dr. Patrick Scott guiding an energetic healing meditation"
            className="h-full w-full object-cover object-[center_18%] opacity-45"
          />
          <div className="hero-veil absolute inset-0" />
        </div>

        <AmbientManaCanvas
          accentHex="#a855f7"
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
            opacity={0.34}
            lightSpread={1.08}
            raysSpeed={0.8}
            mouseInfluence={0.12}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-40 z-[1] opacity-40"
        >
          <OrbitRings size={620} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text={CHAKRA_PROGRAM.title}
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            />

            <RevealBlock immediate delay={0.18} className="mt-5">
              <p className="font-serif text-2xl italic leading-snug text-[#FFBC7D] sm:text-3xl">
                {CHAKRA_PROGRAM.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.26} className="mt-6">
              <p className="max-w-2xl text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Clear the unseen manifestation blocks in your seven energy
                centers using Hawaiian Huna energy work, hypnosis, and guided
                visualization — a complete healing practice in 19 minutes a day.
              </p>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.34}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                <StarBorder
                  as="a"
                  href={CHAKRA_PROGRAM.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  color="#FFBC7D"
                  trailColor="#A855F7"
                  duration={4.8}
                  thickness={1.3}
                  radius={999}
                  hover="lap"
                  sparkle
                  backgroundColor="#FFFFFF"
                  textColor="#18052B"
                  borderColor="rgba(255, 188, 125, 0.48)"
                  className="group gap-3 !py-3 !pl-6 !pr-2.5 text-sm font-semibold transition-colors hover:bg-[#FFBC7D] sm:text-base tabular-nums"
                >
                  <span>{CHAKRA_PROGRAM.ctaLabel}</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </StarBorder>
              </Magnet>

              <a
                href="#seven-chakras"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <Compass className="h-4 w-4" strokeWidth={1.75} />
                <span>Explore the 7 Chakras</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* What Are Chakras + Embedded YouTube Teaching */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <SplitWordReveal
                text={CHAKRA_PROGRAM.whatAreChakras.heading}
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.15] text-[#18052B] sm:text-5xl"
              />
              <RevealBlock delay={0.12} className="mt-6">
                <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg">
                  {CHAKRA_PROGRAM.whatAreChakras.lead}
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.16} className="lg:col-span-6">
              <YouTubeVideoFrame
                youtubeId={CHAKRA_PROGRAM.videos.introYoutubeId}
                title="The 7 Chakras - Meaning & Functions by Dr. Patrick Scott"
                caption="The 7 Chakras — Meaning, Functions & How Energy Flows Through the Body"
                variant="light"
              />
            </RevealBlock>
          </div>

          {/* 4 Pillars Hairline Grid */}
          <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-[#18052B]/12 pt-14 md:grid-cols-2">
            {CHAKRA_PROGRAM.whatAreChakras.pillars.map((pillar, idx) => (
              <RevealBlock key={pillar.title} delay={idx * 0.06}>
                <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-[1.7rem]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-base leading-[1.7] text-[#4A3D5C]">
                  {pillar.body}
                </p>
              </RevealBlock>
            ))}
          </div>
        </div>
      </section>

      {/* Midnight-Violet Interactive Sanskrit Chakra Wave */}
      <ChakraWaveLoop />

      {/* Interactive 7 Chakras Live Resonance Chamber */}
      <section
        id="seven-chakras"
        className="relative overflow-hidden bg-[#18052B] py-20 text-white sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-52 -left-44 opacity-25"
        >
          <OrbitRings size={620} variant="light" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl sm:mb-16">
            <SplitWordReveal
              text="The Seven Energy Centers"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Select any of the seven chakras below to examine its Sanskrit
                lineage, anatomical center, core theme, and how imbalances
                surface in daily life.
              </p>
            </RevealBlock>
          </div>

          <ChakraExplorer chakras={CHAKRA_PROGRAM.chakras} />
        </div>
      </section>

      {/* Digital Suite: 3D Product Mockups with TiltSurface + $27 Offer */}
      <section className="bg-[#E6ECF0] py-20 text-[#18052B] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <SplitWordReveal
                text="Everything Included in Your Daily Practice"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
              />
              <RevealBlock delay={0.1} className="mt-4">
                <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg">
                  Immediate digital access to both the Mana-infused 19-minute
                  meditation audio and the companion Fast Start Guide for one
                  accessible investment.
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.15} className="shrink-0">
              <div className="inline-flex items-baseline gap-3">
                <span className="font-display text-5xl text-[#18052B] tabular-nums sm:text-6xl">
                  {CHAKRA_PROGRAM.price}
                </span>
                <span className="text-sm font-medium text-[#4A3D5C]">
                  One-Time · Lifetime Access
                </span>
              </div>
            </RevealBlock>
          </div>

          {/* Both 3D Digital Product Mockups Elevated with TiltSurface */}
          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {CHAKRA_PROGRAM.includedTools.map((tool, index) => (
              <RevealBlock key={tool.title} delay={index * 0.1} className="h-full">
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.22)"
                  className="rounded-[26px]"
                >
                  <article className="flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#18052B]/12 bg-white shadow-[0_20px_50px_-30px_rgba(24,5,43,0.28)]">
                    <div>
                      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#1D082D] p-7 sm:p-10">
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 opacity-80"
                          style={{
                            background:
                              "radial-gradient(60% 60% at 50% 45%, rgba(168, 85, 247, 0.26) 0%, rgba(255, 188, 125, 0.12) 48%, transparent 74%)",
                          }}
                        />
                        <img
                          src={tool.image}
                          alt={tool.title}
                          className="relative z-10 max-h-full w-auto max-w-full object-contain drop-shadow-[0_18px_32px_rgba(0,0,0,0.48)]"
                        />
                      </div>
                      <div className="p-8 sm:p-10">
                        <h3 className="font-serif text-2xl font-medium leading-snug text-[#18052B] sm:text-3xl">
                          {tool.title}
                        </h3>
                        <p className="mt-3 text-base leading-[1.7] text-[#4A3D5C]">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </TiltSurface>
              </RevealBlock>
            ))}
          </div>

          {/* Secondary Deep-Dive Video + Workshop Photo + Checkout CTA */}
          <div className="mt-16 grid grid-cols-1 items-center gap-10 border-t border-[#18052B]/12 pt-14 lg:grid-cols-12 lg:gap-12">
            <RevealBlock className="lg:col-span-6">
              <YouTubeVideoFrame
                youtubeId={CHAKRA_PROGRAM.videos.deepDiveYoutubeId}
                title="Chakra Clearing Deep Dive with Dr. Patrick Scott"
                caption="How Mana-infused Huna clearing releases energetic resistance to manifestation."
                variant="light"
              />
            </RevealBlock>

            <RevealBlock delay={0.12} className="lg:col-span-6">
              <TiltSurface
                maxTilt={3.5}
                lift={4}
                className="rounded-[22px]"
              >
                <ScrollParallaxImage
                  src={CHAKRA_PROGRAM.workshopImage}
                  alt="Dr. Patrick Scott teaching Huna energy work at a live workshop"
                  speed={16}
                  className="aspect-[16/10] w-full rounded-[22px] bg-[#220C32]"
                />
              </TiltSurface>

              <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#18052B]">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-[#301A50]"
                    strokeWidth={1.5}
                  />
                  <span>Instant digital download upon checkout</span>
                </div>

                <a
                  href={CHAKRA_PROGRAM.checkoutUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#18052B] py-3 pl-6 pr-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50] tabular-nums"
                >
                  <span>{CHAKRA_PROGRAM.ctaLabel}</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </a>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Who Am I To Teach This? */}
      <section className="bg-[#220C32] py-20 text-white sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-5">
              <TiltSurface
                maxTilt={3.5}
                lift={4}
                glowColor="rgba(255, 188, 125, 0.2)"
                className="rounded-[26px]"
              >
                <ScrollParallaxImage
                  src={CHAKRA_PROGRAM.teacherImage}
                  alt="Dr. Patrick Scott, PhD, LCSW, Kumu of Huna"
                  speed={18}
                  imgClassName="object-top"
                  className="aspect-[4/5] w-full rounded-[26px] border border-white/12 bg-[#18052B]"
                />
              </TiltSurface>

              <blockquote className="mt-8 border-t border-white/12 pt-7">
                <BlurText
                  text={CHAKRA_PROGRAM.whoAmI.quote}
                  animateBy="words"
                  effect="focus"
                  focusOnHover
                  delay={50}
                  stepDuration={0.36}
                  blur={7}
                  threshold={0.05}
                  className="font-serif text-2xl italic leading-snug text-[#FFBC7D] sm:text-3xl"
                />
                <footer className="mt-3 text-sm text-[#B5A6CA]">
                  Hawaiian Huna Lineage Proverb
                </footer>
              </blockquote>
            </RevealBlock>

            <div className="lg:col-span-7">
              <SplitWordReveal
                text={CHAKRA_PROGRAM.whoAmI.heading}
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
              />

              <div className="mt-8 space-y-5 text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                {CHAKRA_PROGRAM.whoAmI.paragraphs.map((paragraph, i) => (
                  <RevealBlock key={i} delay={i * 0.06}>
                    <p>{paragraph}</p>
                  </RevealBlock>
                ))}
              </div>

              <RevealBlock
                delay={0.22}
                className="mt-10 border-t border-white/12 pt-8"
              >
                <p className="text-base leading-[1.75] text-[#D8CEE6]">
                  {CHAKRA_PROGRAM.closingNote}
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3 text-sm text-[#D8CEE6] sm:grid-cols-2">
                  {[
                    "Improved emotional stability",
                    "Increased mental clarity",
                    "Enhanced physical well-being",
                    "Inner peace & spiritual connection",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.75}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9">
                  <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                    <StarBorder
                      as="a"
                      href={CHAKRA_PROGRAM.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      color="#FFBC7D"
                      trailColor="#A855F7"
                      duration={4.8}
                      thickness={1.3}
                      radius={999}
                      hover="lap"
                      sparkle
                      backgroundColor="#FFFFFF"
                      textColor="#18052B"
                      borderColor="rgba(255, 188, 125, 0.48)"
                      className="group gap-3 !py-3.5 !pl-7 !pr-3 text-sm font-semibold transition-colors hover:bg-[#FFBC7D] sm:text-base tabular-nums"
                    >
                      <span>{CHAKRA_PROGRAM.ctaLabel}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </StarBorder>
                  </Magnet>
                </div>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection
        imageSrc={NEWSLETTER_CONTENT.image}
        imageAlt={NEWSLETTER_CONTENT.imageAlt}
        title={NEWSLETTER_CONTENT.heading}
        description={NEWSLETTER_CONTENT.description}
        eliteFormUrl={NEWSLETTER_CONTENT.elite360FormUrl}
        variant="light"
      />
    </div>
  );
}
