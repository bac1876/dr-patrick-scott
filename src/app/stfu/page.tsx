import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  MapPin,
  Sparkles,
  Tag,
} from "lucide-react";
import { STFU_PROGRAM } from "@/data/programs";
import { NEWSLETTER_CONTENT } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import { StfuJourneyArc } from "@/components/programs/StfuJourneyArc";
import { KineticMarqueeRibbon } from "@/components/programs/ProgramKineticMenus";
import Threads from "@/components/reactbits/Threads";

export const metadata: Metadata = {
  title: "STFU! & Realm Travels",
  description:
    "Join Dr. Patrick Scott for Realm Travels & STFU! 3-Day Weekend (January 29–31, 2027 in Portland, Oregon & Online via Zoom — save $150 bundled) plus the 6-Month STFU! Coaching Intensive.",
};

export default function StfuPage() {
  return (
    <div className="bg-[#18052B] text-white">
      {/* Atmospheric Hero */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-44 lg:pb-36">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={STFU_PROGRAM.images.hero}
            alt="Dr. Patrick Scott leading the STFU! live workshop"
            className="h-full w-full object-cover object-center opacity-45"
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
          <Threads
            color="#FFBC7D"
            accentColor="#A855F7"
            amplitude={1.2}
            distance={0.2}
            parting={0.6}
            enableMouseInteraction
            opacity={0.55}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-40 z-[2] opacity-45"
        >
          <OrbitRings size={640} variant="gold" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <SplitWordReveal
              text={STFU_PROGRAM.title}
              as="h1"
              immediate
              className="font-display text-5xl font-normal tracking-[0.03em] leading-[1.08] text-white sm:text-6xl lg:text-7xl"
            />

            <RevealBlock immediate delay={0.14} className="mt-4">
              <p className="font-serif text-2xl italic text-[#FFBC7D] sm:text-3xl">
                {STFU_PROGRAM.parenthetical}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.22} className="mt-5">
              <p className="font-serif text-xl text-white sm:text-2xl">
                {STFU_PROGRAM.subtitle}
              </p>
            </RevealBlock>

            {/* Key Event Metadata Strip */}
            <RevealBlock
              immediate
              delay={0.28}
              className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 border-y border-white/15 py-4 text-sm text-[#D8CEE6] sm:text-base"
            >
              <span className="inline-flex items-center gap-2 font-medium text-white tabular-nums">
                <Calendar
                  className="h-4 w-4 text-[#FFBC7D]"
                  strokeWidth={1.5}
                />
                <span>{STFU_PROGRAM.upcomingEvent.dates}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin
                  className="h-4 w-4 text-[#FFBC7D]"
                  strokeWidth={1.5}
                />
                <span>{STFU_PROGRAM.upcomingEvent.location}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-medium text-[#FFBC7D] tabular-nums">
                <Tag className="h-4 w-4" strokeWidth={1.5} />
                <span>{STFU_PROGRAM.upcomingEvent.bundleNote}</span>
              </span>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.34}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href={STFU_PROGRAM.checkoutLinks.bundle.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base tabular-nums"
              >
                <span>{STFU_PROGRAM.checkoutLinks.bundle.label}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </a>

              <a
                href="#journey-arc"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <span>Explore the 3-Stage Arc</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Kinetic Intuitive Calibration Ribbon */}
      <KineticMarqueeRibbon
        texts={[
          "QUIET THE NOISE · AWAKEN INTUITION · REALM TRAVELS · PORTLAND & ZOOM · ",
        ]}
        velocity={46}
        ariaLabel="STFU and Realm Travels themes"
      />

      {/* One Cohesive 3-Day Experience + Registration Options */}
      <section
        id="weekend-experience"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SplitWordReveal
                text="One Unfiltered 3-Day Immersion"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
              />
              <RevealBlock delay={0.12} className="mt-6">
                <p className="text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                  {STFU_PROGRAM.upcomingEvent.intro}
                </p>
              </RevealBlock>

              {/* 3 Direct Registration Links */}
              <RevealBlock delay={0.18} className="mt-9 space-y-3.5">
                <a
                  href={STFU_PROGRAM.checkoutLinks.bundle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#FFBC7D]/45 bg-[#18052B] px-6 py-4 text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#301A50] hover:shadow-[0_18px_40px_-24px_rgba(24,5,43,0.65)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D]/85 to-transparent"
                  />
                  <div>
                    <span className="block font-serif text-xl font-medium tabular-nums">
                      {STFU_PROGRAM.checkoutLinks.bundle.label}
                    </span>
                    <span className="mt-0.5 block text-xs text-[#D8CEE6] tabular-nums">
                      Fri–Sun, Jan 29–31, 2027 · Portland OR &amp; Zoom
                    </span>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <a
                    href={STFU_PROGRAM.checkoutLinks.realmTravels.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#18052B]/14 bg-white px-5 py-4 text-[#18052B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFBC7D] hover:shadow-[0_14px_30px_-22px_rgba(24,5,43,0.28)]"
                  >
                    <span className="text-sm font-semibold">
                      {STFU_PROGRAM.checkoutLinks.realmTravels.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#301A50] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>

                  <a
                    href={STFU_PROGRAM.checkoutLinks.workshopOnly.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#18052B]/14 bg-white px-5 py-4 text-[#18052B] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFBC7D] hover:shadow-[0_14px_30px_-22px_rgba(24,5,43,0.28)]"
                  >
                    <span className="text-sm font-semibold">
                      {STFU_PROGRAM.checkoutLinks.workshopOnly.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#301A50] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </a>
                </div>
              </RevealBlock>
            </div>

            {/* Realm Travels Graphic with TiltSurface */}
            <RevealBlock delay={0.14} className="lg:col-span-6">
              <TiltSurface
                maxTilt={4}
                lift={5}
                glowColor="rgba(255, 188, 125, 0.22)"
                className="rounded-[26px]"
              >
                <div className="relative overflow-hidden rounded-[26px] border border-[#18052B]/12 bg-[#18052B] p-6 shadow-[0_24px_60px_-28px_rgba(24,5,43,0.5)] sm:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-70"
                    style={{
                      background:
                        "radial-gradient(60% 60% at 50% 45%, rgba(157, 107, 255, 0.24) 0%, rgba(255, 188, 125, 0.1) 50%, transparent 74%)",
                    }}
                  />
                  <img
                    src="/assets/images/stfu-realm-graphic.png"
                    alt="Realm Travels and STFU! artwork by Dr. Patrick Scott"
                    className="relative z-10 mx-auto max-h-[420px] w-full object-contain"
                  />
                </div>
              </TiltSurface>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Interactive 3-Stage Clickable Immersion Arc */}
      <section
        id="journey-arc"
        className="bg-[#220C32] py-20 text-white sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-12 max-w-3xl sm:mb-14">
            <SplitWordReveal
              text="The Three-Stage Immersion Arc"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Step cleanly from Friday night&apos;s unstructured Realm Travels
                into two experiential days of STFU! intuitive calibration — and
                onward into the 6-month coaching cohort.
              </p>
            </RevealBlock>
          </div>

          <StfuJourneyArc />
        </div>
      </section>

      {/* Included Chakra Clearing Bonus Band */}
      <section className="bg-[#F8F7FA] py-16 text-[#18052B] sm:py-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <RevealBlock>
            <div className="grid grid-cols-1 items-center gap-8 rounded-[26px] border border-[#18052B]/12 bg-white p-7 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <TiltSurface
                  maxTilt={3.5}
                  lift={4}
                  className="rounded-2xl"
                >
                  <div className="overflow-hidden rounded-2xl bg-[#220C32]">
                    <img
                      src={STFU_PROGRAM.images.chakraBonus}
                      alt="Included Huna Conscious Energy Daily Chakra Clearing Meditation bonus"
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                </TiltSurface>
              </div>
              <div className="lg:col-span-7">
                <h2 className="font-serif text-2xl font-medium text-[#18052B] sm:text-3xl">
                  {STFU_PROGRAM.workshop.bonus.title}
                </h2>
                <p className="mt-3 text-base leading-[1.7] text-[#4A3D5C]">
                  {STFU_PROGRAM.workshop.bonus.description}
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#301A50]">
                  <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                  <span>Included complimentary with workshop enrollment</span>
                </p>
              </div>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* 6-Month STFU! Coaching Intensive Cohort + Dr. Patrick Portrait */}
      <section
        id="coaching-cohort"
        className="relative overflow-hidden bg-[#18052B] py-20 text-white sm:py-28 lg:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -right-44 opacity-30"
        >
          <OrbitRings size={580} variant="light" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <RevealBlock>
                <TiltSurface
                  maxTilt={3.5}
                  lift={4}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[26px]"
                >
                  <ScrollParallaxImage
                    src="/assets/images/dr-patrick-portrait.jpg"
                    alt="Dr. Patrick Scott, PhD, LCSW, Kumu of Huna"
                    speed={18}
                    imgClassName="object-top"
                    className="aspect-[4/5] w-full rounded-[26px] border border-white/12 bg-[#220C32]"
                  />
                </TiltSurface>
              </RevealBlock>

              <RevealBlock delay={0.12} className="mt-6">
                <TiltSurface
                  maxTilt={3.5}
                  lift={4}
                  className="rounded-[22px]"
                >
                  <ScrollParallaxImage
                    src={STFU_PROGRAM.images.coaching}
                    alt="STFU! Executive Coaching cohort session"
                    speed={16}
                    className="aspect-[16/10] w-full rounded-[22px] border border-white/12 bg-[#220C32]"
                  />
                </TiltSurface>
              </RevealBlock>
            </div>

            <div className="lg:col-span-7">
              <SplitWordReveal
                text={STFU_PROGRAM.coachingIntensive.title}
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
              />

              <RevealBlock delay={0.1} className="mt-4">
                <p className="font-serif text-2xl italic text-[#FFBC7D]">
                  {STFU_PROGRAM.coachingIntensive.disclaimer}
                </p>
              </RevealBlock>

              <RevealBlock delay={0.14} className="mt-6">
                <p className="text-base leading-[1.78] text-[#D8CEE6] sm:text-lg">
                  {STFU_PROGRAM.coachingIntensive.intro}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[#B5A6CA]">
                  <strong className="font-semibold text-white">
                    Prerequisite:
                  </strong>{" "}
                  {STFU_PROGRAM.coachingIntensive.prerequisite}
                </p>
              </RevealBlock>

              {/* 5 Cohort Components */}
              <div className="mt-10 divide-y divide-white/12 border-t border-white/12">
                {STFU_PROGRAM.coachingIntensive.components.map(
                  (component, index) => (
                    <RevealBlock
                      key={component.title}
                      delay={index * 0.05}
                      className="py-5"
                    >
                      <div className="flex items-start gap-3.5">
                        <Check
                          className="mt-1.5 h-4 w-4 shrink-0 text-[#FFBC7D]"
                          strokeWidth={1.75}
                        />
                        <div>
                          <h3 className="font-serif text-2xl font-medium text-white">
                            {component.title}
                          </h3>
                          <p className="mt-1.5 text-base leading-[1.7] text-[#D8CEE6]">
                            {component.description}
                          </p>
                        </div>
                      </div>
                    </RevealBlock>
                  )
                )}
              </div>

              <RevealBlock
                delay={0.22}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <a
                  href={STFU_PROGRAM.checkoutLinks.coachingWaitlist.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
                >
                  <span>
                    {STFU_PROGRAM.checkoutLinks.coachingWaitlist.label}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D8CEE6] underline hover:text-[#FFBC7D]"
                >
                  <span>Inquire About Psychic Development Recording</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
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
