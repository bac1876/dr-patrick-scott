import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { COACHING_OFFERINGS, WORK_WITH_ME_HERO } from "@/data/work-with-me";
import {
  FORMER_CLIENTS_SECTION,
  MOUSE_TRAIL_PHOTOS,
  NEWSLETTER_CONTENT,
  SITE_INFO,
} from "@/data/site";
import {
  MouseTrailCTA,
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import {
  KineticMarqueeRibbon,
  PrivateCoachingDeck,
} from "@/components/programs/ProgramKineticMenus";
import Magnet from "@/components/reactbits/Magnet";
import BlurText from "@/components/reactbits/BlurText";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import LightRays from "@/components/reactbits/LightRays";

export const metadata: Metadata = {
  title: "Work With Me — 1-on-1 Coaching & Breakthroughs",
  description:
    "Work privately with Dr. Patrick Scott, PhD, LCSW, Kumu. Individual Transformation Packages, 1.5-Day Breakthrough Sessions, and Executive Coaching trusted by Fortune 50 leaders and visionary founders.",
};

export default function WorkWithMePage() {
  return (
    <div className="bg-[#18052B] text-white">
      {/* Executive Luxury Split Hero with AmbientManaCanvas & ScrollParallaxImage Portrait */}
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
            raysOrigin="top-right"
            opacity={0.34}
            lightSpread={1.05}
            raysSpeed={0.8}
            mouseInfluence={0.14}
          />
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-40 z-[1] opacity-45"
        >
          <OrbitRings size={680} variant="gold" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-48 -left-48 z-[1] opacity-25"
        >
          <OrbitRings size={540} variant="light" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <SplitWordReveal
                text={WORK_WITH_ME_HERO.heading}
                as="h1"
                immediate
                className="font-display text-4xl font-normal tracking-[0.02em] leading-[1.1] text-white sm:text-5xl lg:text-[3.5rem]"
              />

              <div className="mt-7 max-w-xl">
                <BlurText
                  text={WORK_WITH_ME_HERO.subtitle}
                  animateBy="words"
                  effect="blur"
                  trigger="load"
                  delay={24}
                  stepDuration={0.32}
                  blur={6}
                  distance={14}
                  className="text-base leading-[1.78] text-[#D8CEE6] sm:text-lg"
                />
              </div>

              <RevealBlock
                immediate
                delay={0.28}
                className="mt-10 flex flex-wrap items-center gap-4"
              >
                <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                  <Link
                    href={WORK_WITH_ME_HERO.ctaHref}
                    className="group inline-flex items-center gap-3 rounded-full bg-white py-3.5 pl-6 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D] sm:text-base"
                  >
                    <span>{WORK_WITH_ME_HERO.ctaLabel}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </span>
                  </Link>
                </Magnet>

                <a
                  href="#offerings"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
                >
                  <span>Explore Private Engagements</span>
                </a>
              </RevealBlock>

              {/* Discreet Direct Contact Line */}
              <RevealBlock
                immediate
                delay={0.36}
                className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/12 pt-6 text-sm text-[#B5A6CA]"
              >
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FFBC7D] tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.5} />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-[#FFBC7D]"
                >
                  <Mail className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.5} />
                  <span>{SITE_INFO.email}</span>
                </a>
              </RevealBlock>
            </div>

            {/* Portrait of Dr. Patrick Scott in maroon shirt & yellow Hawaiian lei */}
            <RevealBlock immediate delay={0.2} className="lg:col-span-6">
              <TiltSurface
                maxTilt={3.5}
                lift={4}
                glowColor="rgba(255, 188, 125, 0.22)"
                className="rounded-[28px]"
              >
                <ScrollParallaxImage
                  src={WORK_WITH_ME_HERO.image}
                  alt={WORK_WITH_ME_HERO.imageAlt}
                  speed={18}
                  loading="eager"
                  imgClassName="object-top"
                  className="aspect-[4/5] w-full rounded-[28px] border border-white/14 bg-[#220C32] shadow-[0_28px_70px_-34px_rgba(0,0,0,0.75)]"
                />
              </TiltSurface>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Executive Lineage & Former Clients Authority Band */}
      <section className="border-y border-white/10 bg-[#220C32] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <h2 className="font-serif text-3xl font-medium text-white sm:text-4xl">
                {FORMER_CLIENTS_SECTION.title}
              </h2>
              <p className="mt-3 text-sm leading-[1.75] text-[#D8CEE6] sm:text-base">
                {FORMER_CLIENTS_SECTION.description}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-7">
              <div className="grid grid-cols-2 items-center gap-5 sm:grid-cols-4 sm:gap-6">
                {FORMER_CLIENTS_SECTION.clients.map((client) => (
                  <SpotlightCard
                    key={client.name}
                    theme="dark"
                    spotlightColor="#FFBC7D"
                    intensity={0.2}
                    borderGlow={0.72}
                    proximity={95}
                    style={
                      {
                        "--spotlight-card-surface": "#18052B",
                        "--spotlight-card-border": "rgba(255, 255, 255, 0.1)",
                        "--spotlight-card-shadow": "none",
                      } as React.CSSProperties
                    }
                    className="flex items-center justify-center !rounded-2xl !px-5 !py-6"
                  >
                    <img
                      src={client.logo}
                      alt={client.alt}
                      className="h-8 w-auto max-w-[110px] object-contain brightness-0 invert opacity-85"
                    />
                  </SpotlightCard>
                ))}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Executive Authority Velocity Strip */}
      <KineticMarqueeRibbon
        texts={[
          "REEBOK · HBO · TIME WARNER · PROCTER & GAMBLE · FORTUNE 50 ADVISORY · 35+ YEARS MASTERY · ",
        ]}
        velocity={42}
        surface="midnight"
        ariaLabel="Executive advisory and client authority"
      />

      {/* Scroll-Driven Layered Sticky Chapter Deck: Three Private Coaching Pathways */}
      <PrivateCoachingDeck offerings={COACHING_OFFERINGS} />

      {/* Supercharged Interactive Private Consultation Invitation */}
      <MouseTrailCTA
        headline="Begin Your Private Breakthrough"
        subcopy="Reach out directly to discuss an Individual Transformation Package, a 1.5-Day Breakthrough Session, or ongoing Executive Coaching with Dr. Patrick Scott."
        ctaLabel="Schedule an Inquiry"
        ctaHref="/contact"
        avatarSrc={WORK_WITH_ME_HERO.image}
        avatarAlt="Dr. Patrick Scott"
        trailImages={MOUSE_TRAIL_PHOTOS}
        variant="plum"
        className="bg-[#18052B]"
      />

      {/* Community Newsletter */}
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
