import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
} from "lucide-react";
import {
  FEATURED_LIVE_EVENT,
  LIVE_EVENTS_HERO,
  LIVE_EVENTS_SCHEDULE,
} from "@/data/events";
import { HUNA_PROGRAM } from "@/data/programs";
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
import { EventScheduleFilter } from "@/components/programs/EventScheduleFilter";
import {
  KineticMarqueeRibbon,
  LiveEventsRoomMarquee,
} from "@/components/programs/ProgramKineticMenus";
import LightRays from "@/components/reactbits/LightRays";

export const metadata: Metadata = {
  title: "Live Events — 2026–2027 Schedule",
  description:
    "View Dr. Patrick Scott's complete 2026–2027 live events schedule including Realm Travels & STFU! in Portland & Japan, monthly Ho'o Ku'u Zoom webinars, Integral Life Master Classes, and Huna immersions.",
};

export default function LiveEventsPage() {
  return (
    <div className="bg-[#18052B] text-white">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-44 lg:pb-36">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={LIVE_EVENTS_HERO.heroImage}
            alt={LIVE_EVENTS_HERO.heroImageAlt}
            className="h-full w-full object-cover object-[center_15%] opacity-45"
          />
          <div className="hero-veil absolute inset-0" />
        </div>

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
            lightSpread={1.05}
            raysSpeed={0.85}
            mouseInfluence={0.14}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-40 z-[1] opacity-45"
        >
          <OrbitRings size={640} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text={LIVE_EVENTS_HERO.heading}
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            />

            <RevealBlock immediate delay={0.16} className="mt-5">
              <p className="font-serif text-2xl italic leading-snug text-[#FFBC7D] sm:text-3xl">
                {LIVE_EVENTS_HERO.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.24} className="mt-6">
              <p className="max-w-2xl text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                {LIVE_EVENTS_HERO.description}
              </p>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.32}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href="#schedule"
                className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
              >
                <span>Browse 2026–2027 Calendar</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </a>

              <a
                href="#featured-event"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <span>Featured 3-Day Weekend</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Global Gatherings Velocity Ribbon */}
      <KineticMarqueeRibbon
        texts={[
          "JAPAN NOV 2026 · PORTLAND JAN 2027 · KONA HAWAIʻI · SAN DIEGO · LAS VEGAS · LIVE ON ZOOM · ",
        ]}
        velocity={44}
        ariaLabel="Global live gatherings locations"
      />

      {/* Featured Live Immersion Spotlight with TiltSurface */}
      <section
        id="featured-event"
        className="bg-[#220C32] py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <RevealBlock className="lg:col-span-6">
              <TiltSurface
                maxTilt={3.5}
                lift={5}
                glowColor="rgba(255, 188, 125, 0.22)"
                className="rounded-[28px]"
              >
                <div className="relative overflow-hidden rounded-[28px] border border-[#FFBC7D]/35 bg-[#18052B] p-8 shadow-[0_28px_70px_-34px_rgba(0,0,0,0.75)] sm:p-10">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D]/85 to-transparent"
                  />

                  <SplitWordReveal
                    text={FEATURED_LIVE_EVENT.title}
                    as="h2"
                    className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
                  />

                  {FEATURED_LIVE_EVENT.subtitle && (
                    <p className="mt-3 font-serif text-xl italic text-[#FFBC7D] sm:text-2xl">
                      {FEATURED_LIVE_EVENT.subtitle}
                    </p>
                  )}

                  <div className="mt-7 space-y-3 border-y border-white/12 py-5 text-sm text-[#D8CEE6] sm:text-base">
                    <p className="flex items-center gap-2.5 font-medium text-white tabular-nums">
                      <Calendar
                        className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <span>{FEATURED_LIVE_EVENT.dateLabel}</span>
                    </p>
                    <p className="flex items-start gap-2.5 tabular-nums">
                      <Clock
                        className="mt-1 h-4 w-4 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <span>{FEATURED_LIVE_EVENT.timeLabel}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin
                        className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <span>{FEATURED_LIVE_EVENT.location}</span>
                    </p>
                  </div>

                  <p className="mt-6 text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                    {FEATURED_LIVE_EVENT.description}
                  </p>

                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <a
                      href={FEATURED_LIVE_EVENT.registerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-3 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base tabular-nums"
                    >
                      <span>{FEATURED_LIVE_EVENT.registerLabel}</span>
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                      </span>
                    </a>

                    <Link
                      href={FEATURED_LIVE_EVENT.detailsHref}
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                    >
                      <span>Explore STFU! &amp; Realm Travels</span>
                    </Link>
                  </div>
                </div>
              </TiltSurface>
            </RevealBlock>

            <div className="space-y-6 lg:col-span-6">
              <RevealBlock>
                <TiltSurface
                  maxTilt={4}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[24px]"
                >
                  <ScrollParallaxImage
                    src={LIVE_EVENTS_HERO.featuredImage}
                    alt={LIVE_EVENTS_HERO.featuredImageAlt}
                    speed={16}
                    className="aspect-[16/10] w-full rounded-[24px] border border-white/12 bg-[#18052B]"
                  />
                </TiltSurface>
              </RevealBlock>

              <RevealBlock delay={0.1}>
                <YouTubeVideoFrame
                  youtubeId={LIVE_EVENTS_HERO.youtubeId}
                  title="Inside Dr. Patrick Scott's Live Transformational Events"
                  caption="Experience the energy, community, and breakthroughs of our live rooms."
                  variant="dark"
                />
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Scrubbed Dual Photo Marquee: Inside the Live Rooms */}
      <LiveEventsRoomMarquee />

      {/* Interactive 2026–2027 Chronological Spotlight Ledger */}
      <section
        id="schedule"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <SplitWordReveal
                text="2026–2027 Calendar of Gatherings"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
              />
              <RevealBlock delay={0.1} className="mt-4">
                <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg tabular-nums">
                  Filter all {LIVE_EVENTS_SCHEDULE.length} scheduled live
                  gatherings from November 2026 through June 2027, plus upcoming
                  2027 Huna cohorts. All virtual sessions list Pacific Standard
                  Time (PST).
                </p>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.14} className="shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#18052B] underline hover:text-[#301A50]"
              >
                <span>Inquire About Private &amp; Group Events</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
              </Link>
            </RevealBlock>
          </div>

          <EventScheduleFilter
            events={LIVE_EVENTS_SCHEDULE}
            hunaLevels={HUNA_PROGRAM.levels}
            hunaWaitlistUrl={HUNA_PROGRAM.waitlistFormUrl}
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
