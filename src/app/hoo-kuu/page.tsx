import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  EyeOff,
  Headphones,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Video,
} from "lucide-react";
import { HOOKUU_PROGRAM } from "@/data/programs";
import { LIVE_EVENTS_SCHEDULE } from "@/data/events";
import { NEWSLETTER_CONTENT } from "@/data/site";
import { RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  BreathingAura,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import { YouTubeVideoFrame } from "@/components/programs/YouTubeVideoFrame";
import { PricingTierLedger } from "@/components/programs/PricingTierLedger";
import { KineticMarqueeRibbon } from "@/components/programs/ProgramKineticMenus";
import Magnet from "@/components/reactbits/Magnet";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import BlurText from "@/components/reactbits/BlurText";
import Silk from "@/components/reactbits/Silk";

export const metadata: Metadata = {
  title: "Ho'o Ku'u — Monthly Confidential Release Webinars",
  description:
    "Ho'o Ku'u means 'to make release.' Join Dr. Patrick Scott's monthly confidential Zoom clearing webinars to release core wounds, trauma, negative emotions, and limiting beliefs. Backed by a 90-day guarantee.",
};

const BENEFIT_ICONS = [
  Sparkles,
  MessageCircle,
  Video,
  EyeOff,
  Headphones,
  ShieldCheck,
];

export default function HooKuuPage() {
  const upcomingHooKuuDates = LIVE_EVENTS_SCHEDULE.filter(
    (event) => event.category === "hoo-kuu"
  ).slice(0, 4);

  return (
    <div className="bg-[#18052B] text-white">
      {/* Atmospheric Hero */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-24 sm:pt-40 sm:pb-32 lg:pt-44 lg:pb-36">
        <div aria-hidden="true" className="absolute inset-0">
          <img
            src={HOOKUU_PROGRAM.heroImage}
            alt="Ho'o Ku'u ancient Hawaiian energetic release gathering"
            className="h-full w-full object-cover object-center opacity-45"
          />
          <div className="hero-veil absolute inset-0" />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] opacity-45 mix-blend-screen"
        >
          <Silk
            color="#35165E"
            sheenColor="#FFBC7D"
            speed={1.7}
            scale={1.4}
            sheen={0.55}
            glow={0.32}
            noiseIntensity={0.8}
            mouseInteraction
            clickRipple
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
          className="pointer-events-none absolute -top-28 -right-40 z-[2] opacity-40"
        >
          <OrbitRings size={620} variant="light" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text={HOOKUU_PROGRAM.title}
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-6xl"
            />

            <RevealBlock immediate delay={0.16} className="mt-4">
              <p className="font-serif text-2xl italic text-[#FFBC7D] sm:text-3xl">
                {HOOKUU_PROGRAM.hawaiianMeaning} — {HOOKUU_PROGRAM.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.24} className="mt-6">
              <p className="max-w-2xl text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                The most powerful clearing technique Dr. Patrick Scott uses with
                his $60,000/year executive coaching clients — brought into a
                private, completely confidential monthly live Zoom webinar.
              </p>
            </RevealBlock>

            <RevealBlock
              immediate
              delay={0.32}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnet padding={40} magnetStrength={4} maxOffset={8} scale={1.02}>
                <a
                  href="#pricing"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
                >
                  <span>View Membership Options</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </a>
              </Magnet>

              <a
                href="#overview-video"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
              >
                <span>Watch Overview</span>
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Calm Energetic Release Velocity Ribbon */}
      <KineticMarqueeRibbon
        texts={[
          "HO'O KU'U · TO MAKE RELEASE · CONFIDENTIAL LIVE ZOOM · 90-DAY GUARANTEE · ",
        ]}
        velocity={38}
        ariaLabel="Ho'o Ku'u program essence"
      />

      {/* The Confidential Zoom Release Experience */}
      <section
        id="overview-video"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SplitWordReveal
                text="Deep Release in Complete Privacy"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.15] text-[#18052B] sm:text-5xl"
              />

              <div className="mt-7 space-y-5 text-base leading-[1.78] text-[#4A3D5C] sm:text-lg">
                {HOOKUU_PROGRAM.paragraphs.map((paragraph, index) => (
                  <RevealBlock key={index} delay={index * 0.06}>
                    <p>{paragraph}</p>
                  </RevealBlock>
                ))}
              </div>

              {/* Confidential Zoom Release Sanctuary Block with Serene BreathingAura */}
              <RevealBlock delay={0.2} className="mt-10">
                <div className="relative overflow-hidden rounded-[24px] border border-[#FFBC7D]/30 bg-[#18052B] p-6 text-white shadow-[0_24px_60px_-30px_rgba(24,5,43,0.55)] sm:p-8">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-24 -right-20 h-72 w-72"
                  >
                    <BreathingAura colorHex="#FFBC7D" className="h-full w-full" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 opacity-70"
                  >
                    <BreathingAura colorHex="#9d6bff" className="h-full w-full" />
                  </div>

                  <div className="relative z-10 grid grid-cols-1 gap-6 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                    <div className="flex items-start gap-3 pt-0 sm:pr-4">
                      <EyeOff
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Off-Camera &amp; Private
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#D8CEE6]">
                          No participant sees or hears another.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 pt-5 sm:px-4 sm:pt-0">
                      <Video
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Recordings Sent
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#D8CEE6]">
                          Practice anytime between live calls.
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 pt-5 sm:pl-4 sm:pt-0">
                      <ShieldCheck
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-sm font-semibold text-white tabular-nums">
                          90-Day Guarantee
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#D8CEE6]">
                          Experience Ho&apos;o Ku&apos;u completely risk-free.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </RevealBlock>
            </div>

            <div className="space-y-8 lg:col-span-6">
              <RevealBlock>
                <YouTubeVideoFrame
                  youtubeId={HOOKUU_PROGRAM.videos.overviewYoutubeId}
                  title="Ho'o Ku'u Overview by Dr. Patrick Scott"
                  caption="How Ho'o Ku'u partners the unconscious mind with the Higher Self to clear deep blocks."
                  variant="light"
                />
              </RevealBlock>

              <RevealBlock delay={0.1}>
                <TiltSurface maxTilt={3.5} lift={4} className="rounded-[22px]">
                  <ScrollParallaxImage
                    src={HOOKUU_PROGRAM.workshopImage}
                    alt="Dr. Patrick Scott facilitating a Ho'o Ku'u release workshop"
                    speed={18}
                    className="aspect-[16/10] w-full rounded-[22px] bg-[#220C32]"
                  />
                </TiltSurface>
              </RevealBlock>
            </div>
          </div>
        </div>
      </section>

      {/* What Your Membership Includes + Deeper Look Video & Photos */}
      <section className="relative overflow-hidden bg-[#220C32] py-20 text-white sm:py-28 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-40"
        >
          <BreathingAura colorHex="#FFBC7D" className="h-full w-full" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text="What Your Ho'o Ku'u Membership Includes"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.15] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                Monthly live energy clearing, direct Q&amp;A coaching with Dr.
                Patrick, and a library of recordings designed for sustained
                momentum.
              </p>
            </RevealBlock>
          </div>

          {/* 6 Benefits Hairline Ledger */}
          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 border-t border-white/12 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {HOOKUU_PROGRAM.membershipIncludes.map((benefit, index) => {
              const Icon = BENEFIT_ICONS[index % BENEFIT_ICONS.length];
              return (
                <RevealBlock key={benefit.title} delay={index * 0.05}>
                  <div className="flex items-start gap-4">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/14 text-[#FFBC7D]">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl font-medium leading-snug text-white">
                        {benefit.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-[1.75] text-[#D8CEE6] sm:text-base">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>

          {/* Deeper Look Video + Session & Workshop Diptych */}
          <div className="mt-20 grid grid-cols-1 items-start gap-10 border-t border-white/12 pt-16 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <YouTubeVideoFrame
                youtubeId={HOOKUU_PROGRAM.videos.moreInfoYoutubeId}
                title="Inside Live Ho'o Ku'u Sessions with Dr. Patrick Scott"
                caption="A closer look at what happens inside our monthly live Zoom clearing sessions."
                variant="dark"
              />
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <TiltSurface maxTilt={4} lift={4} className="rounded-[20px]">
                  <ScrollParallaxImage
                    src={HOOKUU_PROGRAM.sessionImage}
                    alt="Intimate clearing session led by Dr. Patrick Scott"
                    speed={16}
                    className="aspect-[4/3] w-full rounded-[20px] border border-white/12 bg-[#18052B]"
                  />
                </TiltSurface>
                <TiltSurface maxTilt={4} lift={4} className="rounded-[20px]">
                  <ScrollParallaxImage
                    src={HOOKUU_PROGRAM.secondaryWorkshopImage}
                    alt="Las Vegas Huna and Ho'o Ku'u workshop room"
                    speed={16}
                    className="aspect-[4/3] w-full rounded-[20px] border border-white/12 bg-[#18052B]"
                  />
                </TiltSurface>
              </div>

              {/* Upcoming Live Zoom Dates Preview */}
              <div className="mt-7 border-t border-white/12 pt-6">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-serif text-xl font-medium text-white">
                    Upcoming Live Zoom Sessions
                  </h3>
                  <Link
                    href="/live-events"
                    className="text-sm font-medium text-[#FFBC7D] underline hover:text-white"
                  >
                    Full 2026–2027 Schedule
                  </Link>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#D8CEE6] sm:grid-cols-2">
                  {upcomingHooKuuDates.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-2 tabular-nums"
                    >
                      <Calendar
                        className="h-3.5 w-3.5 shrink-0 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <span>
                        {item.dateLabel} · 5:30–6:30 PM PST
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Tiers & 90-Day Guarantee */}
      <section
        id="pricing"
        className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <SplitWordReveal
              text="Choose Your Ho'o Ku'u Pathway"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-[1.75] text-[#4A3D5C] sm:text-lg">
                Start with a single non-subscription session, join monthly, or
                commit to a full year of monthly release and save $567.
              </p>
            </RevealBlock>
          </div>

          {/* 90-Day Money-Back Guarantee Spotlight Surface */}
          <RevealBlock delay={0.14} className="mx-auto mt-10 max-w-4xl">
            <SpotlightCard
              theme="light"
              spotlightColor="#FFBC7D"
              intensity={0.22}
              borderGlow={0.78}
              proximity={95}
              style={
                {
                  "--spotlight-card-surface": "#FFFFFF",
                  "--spotlight-card-border": "rgba(24, 5, 43, 0.12)",
                  "--spotlight-card-shadow": "none",
                } as React.CSSProperties
              }
              className="flex flex-col items-start gap-5 !rounded-[22px] !px-7 !py-6 sm:flex-row sm:items-center sm:!px-9 sm:!py-7"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D]">
                <ShieldCheck className="h-5 w-5" strokeWidth={1.5} />
              </span>
              <div>
                <h3 className="font-serif text-xl font-medium text-[#18052B] sm:text-2xl tabular-nums">
                  90-Day Money-Back Guarantee
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#4A3D5C] sm:text-base">
                  Step into Monthly Ho&apos;o Ku&apos;u with complete peace of
                  mind — your membership is backed by Dr. Patrick Scott&apos;s
                  full 90-day risk-free guarantee.
                </p>
              </div>
            </SpotlightCard>
          </RevealBlock>

          {/* 3 Transparent Pricing Tiers with Upgraded TiltSurface */}
          <PricingTierLedger
            tiers={HOOKUU_PROGRAM.pricingTiers}
            disclaimer={HOOKUU_PROGRAM.subscriptionDisclaimer}
            variant="light"
            className="mt-12"
          />

          {/* Hawaiian Sign-off + Workshop Memory */}
          <RevealBlock
            delay={0.16}
            className="mt-20 grid grid-cols-1 items-center gap-10 border-t border-[#18052B]/12 pt-14 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <TiltSurface maxTilt={3.5} lift={4} className="rounded-[22px]">
                <ScrollParallaxImage
                  src={HOOKUU_PROGRAM.replacedWorkshopImage}
                  alt="Dr. Patrick Scott speaking to students at a transformational workshop"
                  speed={16}
                  className="aspect-[16/10] w-full rounded-[22px] bg-[#220C32]"
                />
              </TiltSurface>
            </div>
            <div className="lg:col-span-7">
              <BlurText
                text={HOOKUU_PROGRAM.signOff}
                animateBy="words"
                effect="blur"
                delay={45}
                stepDuration={0.34}
                blur={6}
                distance={14}
                threshold={0.05}
                className="font-serif text-3xl italic leading-snug text-[#18052B] sm:text-4xl"
              />
              <p className="mt-3 max-w-xl text-base leading-[1.75] text-[#4A3D5C]">
                Have questions about whether Monthly Ho&apos;o Ku&apos;u or
                private 1-on-1 clearing is the strongest fit for what you are
                navigating? Reach out to Dr. Patrick&apos;s team directly.
              </p>
              <div className="mt-6">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#18052B] underline hover:text-[#301A50]"
                >
                  <span>Connect With Our Team</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </RevealBlock>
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
