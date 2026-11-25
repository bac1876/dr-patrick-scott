import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Info, Video } from "lucide-react";
import { MASTERCLASS_PROGRAM } from "@/data/programs";
import { LIVE_EVENTS_SCHEDULE } from "@/data/events";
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
import { PricingTierLedger } from "@/components/programs/PricingTierLedger";
import { MasterClassTopicsGrid } from "@/components/programs/MasterClassTopicsGrid";
import { KineticMarqueeRibbon } from "@/components/programs/ProgramKineticMenus";
import Silk from "@/components/reactbits/Silk";

export const metadata: Metadata = {
  title: "Integral Life Master Class",
  description:
    "Born out of Huna Level 4 Advanced Practitioner Training, Dr. Patrick Scott's monthly 2-hour Zoom Master Class explores space clearing, soul retrieval, past life regression, psychic readings, and dream interpretation.",
};

export default function IntegralLifeMasterClassPage() {
  const masterClassDates = LIVE_EVENTS_SCHEDULE.filter(
    (event) => event.category === "master-class"
  );

  return (
    <div className="bg-[#18052B] text-white">
      {/* Hero Band */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-44 lg:pb-36">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={MASTERCLASS_PROGRAM.heroImage}
            alt="Dr. Patrick Scott teaching the Integral Life Master Class"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="hero-veil absolute inset-0" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-45 mix-blend-screen"
        >
          <Silk
            color="#2A1250"
            sheenColor="#FFBC7D"
            speed={1.9}
            scale={1.35}
            sheen={0.55}
            glow={0.32}
            noiseIntensity={0.8}
            mouseInteraction
          />
        </div>

        <AmbientManaCanvas
          accentHex="#9d6bff"
          secondaryHex="#FFBC7D"
          density="medium"
          className="z-[2]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-40 z-[2] opacity-45"
        >
          <OrbitRings size={620} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text={MASTERCLASS_PROGRAM.title}
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            />

            <RevealBlock immediate delay={0.16} className="mt-5">
              <p className="font-serif text-2xl italic leading-snug text-[#FFBC7D] sm:text-3xl">
                {MASTERCLASS_PROGRAM.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.24}
              className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-y border-white/15 py-4 text-sm text-[#D8CEE6] sm:text-base"
            >
              <span className="inline-flex items-center gap-2 font-medium text-white tabular-nums">
                <Clock className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.5} />
                <span>Wednesdays · 5:00 PM – 7:00 PM (PST)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Video className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.5} />
                <span>Monthly 2-Hour Live Zoom + Full Recording</span>
              </span>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.32}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#enrollment"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
              >
                <span>View Enrollment Options</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </a>

              <a
                href="#upcoming-wednesdays"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <span>2026–2027 Session Dates</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Advanced Practitioner Velocity Ribbon */}
      <KineticMarqueeRibbon
        texts={[
          "INTEGRAL LIFE MASTER CLASS · ADVANCED PRACTITIONERS · LIVE MONTHLY ZOOM · 35+ YEARS MASTERY · ",
        ]}
        velocity={42}
        ariaLabel="Integral Life Master Class highlights"
      />

      {/* Huna Level 4 Lineage, Hover-Illuminating Curriculum Tiles & Overview Video */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SplitWordReveal
                text="Born From Huna Level 4 Advanced Training"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
              />

              <RevealBlock delay={0.1} className="mt-6">
                <p className="text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                  {MASTERCLASS_PROGRAM.intro}
                </p>
              </RevealBlock>

              {/* 8 Advanced Topics as Hover-Illuminating Tiles */}
              <RevealBlock delay={0.16} className="mt-10">
                <h3 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                  Advanced Practitioner Topics Explored
                </h3>
                <MasterClassTopicsGrid topics={MASTERCLASS_PROGRAM.topics} />
              </RevealBlock>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <RevealBlock>
                <YouTubeVideoFrame
                  youtubeId={MASTERCLASS_PROGRAM.youtubeId}
                  title="Integral Life Master Class with Dr. Patrick Scott"
                  caption="Dr. Patrick Scott introduces the ongoing Integral Life Master Class series."
                  variant="light"
                />
              </RevealBlock>

              {/* Session Logistics */}
              <RevealBlock
                delay={0.12}
                className="rounded-[24px] border border-[#18052B]/12 bg-white p-8"
              >
                <h3 className="font-serif text-2xl font-medium text-[#18052B]">
                  How Monthly Sessions Work
                </h3>
                <ul className="mt-5 space-y-4">
                  {MASTERCLASS_PROGRAM.logistics.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-3 text-base leading-[1.68] text-[#4A3D5C]"
                    >
                      <Info
                        className="mt-1 h-4 w-4 shrink-0 text-[#68587D]"
                        strokeWidth={1.5}
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Preserved Training Photography with TiltSurface & Upcoming Wednesday Schedule */}
      <section
        id="upcoming-wednesdays"
        className="bg-[#220C32] py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          {/* 3 Preserved Gallery Images Wrapped in TiltSurface */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MASTERCLASS_PROGRAM.galleryImages.map((imageSrc, index) => (
              <RevealBlock key={imageSrc} delay={index * 0.08}>
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.22)"
                  className="rounded-[22px]"
                >
                  <ScrollParallaxImage
                    src={imageSrc}
                    alt={`Integral Life Master Class advanced training session ${index + 1}`}
                    speed={16}
                    className="aspect-[4/3] w-full rounded-[22px] border border-white/12 bg-[#18052B]"
                  />
                </TiltSurface>
              </RevealBlock>
            ))}
          </div>

          {/* Upcoming Wednesday Zoom Dates */}
          <div className="mt-16 border-t border-white/12 pt-14">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <SplitWordReveal
                  text="2026–2027 Monthly Zoom Schedule"
                  as="h2"
                  className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-4xl"
                />
                <p className="mt-2.5 text-base text-[#D8CEE6] tabular-nums">
                  Wednesdays · 5:00 PM – 7:00 PM (PST) · Live via Zoom +
                  Recordings Included
                </p>
              </div>
              <Link
                href="/live-events"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#FFBC7D] underline hover:text-white"
              >
                <span>View Full Live Events Calendar</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {masterClassDates.map((session, idx) => (
                <RevealBlock key={session.id} delay={idx * 0.04}>
                  <div className="group relative overflow-hidden rounded-2xl border border-white/12 bg-[#18052B] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFBC7D]/55">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D]/85 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    />
                    <div className="flex items-center gap-2 text-[#FFBC7D]">
                      <Calendar className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                      <span className="font-serif text-xl font-medium text-white tabular-nums">
                        {session.dateLabel}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#B5A6CA] tabular-nums">
                      {session.timeLabel}
                    </p>
                  </div>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing & Enrollment Tiers with Upgraded TiltSurface Ledger */}
      <section
        id="enrollment"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <SplitWordReveal
              text="Master Class Enrollment"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg">
                Attend a single monthly 2-hour Master Class for $200, or enroll
                in the six-month package for $900 and save $300.
              </p>
            </RevealBlock>
          </div>

          <PricingTierLedger
            tiers={MASTERCLASS_PROGRAM.pricingTiers}
            variant="light"
            className="mt-12"
          />
        </div>
      </section>

      {/* Newsletter */}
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
