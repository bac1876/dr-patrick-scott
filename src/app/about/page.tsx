import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  ABOUT_HERO,
  PATRICK_BIO,
  PATRICK_CREDENTIALS,
  TEAM_MEMBERS,
} from "@/data/about";
import { NEWSLETTER_CONTENT } from "@/data/site";
import {
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import {
  AmbientManaCanvas,
  BreathingAura,
  ScrollParallaxImage,
  TiltSurface,
} from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { NewsletterSection } from "@/components/NewsletterSection";
import { LineageExplorer } from "@/components/stories/LineageExplorer";
import { CredentialsLedger } from "@/components/stories/CredentialsLedger";
import { AboutOrbitalJourney } from "@/components/stories/AboutOrbitalJourney";
import CircularText from "@/components/reactbits/CircularText";
import Magnet from "@/components/reactbits/Magnet";
import CountUp from "@/components/reactbits/CountUp";
import BlurText from "@/components/reactbits/BlurText";
import SoftAurora from "@/components/reactbits/SoftAurora";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";

export const metadata: Metadata = {
  title: "About Dr. Patrick Scott & The Team",
  description:
    "Meet Dr. Patrick Scott, PhD, LCSW, Kumu of Huna — 35+ years bridging Western clinical psychology, executive advisory, and 28th-generation Ancient Hawaiian Healing Arts — alongside Michelle and Joshua at Integral Life Systems.",
};

export default function AboutPage() {
  return (
    <>
      {/* Hero — Midnight Violet with SoftAurora, AmbientManaCanvas, BreathingAura & OrbitRings */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <SoftAurora
            color1="#7B3FE4"
            color2="#FFBC7D"
            opacity={0.38}
            speed={0.55}
            enableMouseInteraction
          />
        </div>
        <AmbientManaCanvas density="medium" />
        <div className="pointer-events-none absolute -top-28 right-[-10%] opacity-50">
          <OrbitRings size={620} variant="light" animate />
        </div>
        <div className="pointer-events-none absolute bottom-[-22%] left-[-12%] opacity-30">
          <OrbitRings size={520} variant="gold" animate />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Title & Credentials */}
            <div className="lg:col-span-7">
              <SplitWordReveal
                text={ABOUT_HERO.heading}
                as="h1"
                immediate
                className="font-display text-4xl font-normal tracking-[0.015em] leading-[1.12] text-white sm:text-5xl lg:text-[3.75rem]"
              />

              <RevealBlock immediate delay={0.14} className="mt-5">
                <p className="font-serif text-xl italic text-[#FFBC7D] sm:text-2xl">
                  PhD, LCSW, Kumu of Huna — 35+ Years Guiding Transformation
                </p>
              </RevealBlock>

              <RevealBlock immediate delay={0.22} className="mt-6 max-w-[64ch]">
                <p className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg">
                  Founder of Integral Life Systems and Clinical Director of
                  HeadsUP Guidance and Wellness Centers of Nevada, Dr. Patrick
                  Scott bridges rigorous Western psychotherapy with
                  28th-generation Ancient Hawaiian Healing Arts to help
                  individuals and leaders step beyond limitation into authentic
                  brilliance.
                </p>
              </RevealBlock>

              <RevealBlock
                immediate
                delay={0.3}
                className="mt-9 flex flex-wrap items-center gap-4"
              >
                <Magnet padding={42} magnetStrength={4} maxOffset={8} scale={1.02}>
                  <Link
                    href="/work-with-me"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-white py-3.5 pl-7 pr-6 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                  >
                    <span>Work With Dr. Patrick</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </Magnet>
                <Link
                  href="/online-programs"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </RevealBlock>
            </div>

            {/* Portrait Framed with BreathingAura, OrbitRings, Parallax, 3D Tilt & Heritage Seal */}
            <RevealBlock immediate delay={0.18} className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="pointer-events-none absolute -inset-12 flex items-center justify-center opacity-75">
                  <BreathingAura colorHex="#FFBC7D" className="h-[440px] w-[440px]" />
                </div>
                <div className="pointer-events-none absolute -inset-8 flex items-center justify-center opacity-45">
                  <OrbitRings size={480} variant="gold" animate />
                </div>
                <TiltSurface
                  maxTilt={4.5}
                  lift={5}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[24px]"
                >
                  <figure className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#220C32] transition-colors duration-500 hover:border-[#FFBC7D]/45">
                    <ScrollParallaxImage
                      src={ABOUT_HERO.portrait}
                      alt={ABOUT_HERO.portraitAlt}
                      speed={18}
                      loading="eager"
                      className="aspect-[4/5] w-full"
                      imgClassName="object-top"
                    />
                    <figcaption className="border-t border-white/10 px-6 py-4 font-serif text-lg italic text-[#D8CEE6]">
                      {PATRICK_BIO.hunaProverb}
                    </figcaption>
                  </figure>
                </TiltSurface>

                {/* Rotating Hawaiian-Gold Heritage Medallion Seal */}
                <div className="absolute -top-7 -left-7 z-20 hidden rounded-full border border-[#FFBC7D]/30 bg-[#18052B]/95 p-1.5 sm:block">
                  <CircularText
                    text="28TH GENERATION HUNA · INTEGRAL LIFE SYSTEMS · "
                    spinDuration={26}
                    onHover="slowDown"
                    size={112}
                    fontSize={7.2}
                    fontWeight={600}
                    color="#FFBC7D"
                    ring
                    ringColor="rgba(255, 188, 125, 0.26)"
                    draggable
                    className="mx-0"
                  >
                    <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-[#FFBC7D]/40 bg-[#220C32] p-1">
                      <img
                        src="/assets/brand/ILS-FINAL-LOGO-CIRCLE.png"
                        alt="Integral Life Systems emblem"
                        className="h-full w-full object-contain"
                      />
                    </span>
                  </CircularText>
                </div>
              </div>
            </RevealBlock>
          </div>

          {/* Horizontal Stat Strip with Rolling Odometer CountUp */}
          <RevealBlock delay={0.25} className="mt-16 border-t border-white/12 pt-10 sm:mt-20">
            <dl className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {PATRICK_BIO.stats.map((stat, idx) => {
                const match = /^(\d+)(.*)$/.exec(stat.value);
                const numericTarget = match ? Number(match[1]) : 0;
                const suffix = match ? match[2] : "";
                return (
                  <div key={stat.label}>
                    <dt className="text-sm text-[#B5A6CA]">{stat.label}</dt>
                    <dd className="tabular-nums mt-1.5 font-serif text-4xl font-medium text-[#FFBC7D] sm:text-5xl">
                      {match ? (
                        <CountUp
                          to={numericTarget}
                          from={0}
                          suffix={suffix}
                          mode="roll"
                          easing="expo"
                          duration={1.5}
                          delay={idx * 0.08}
                          trigger="load"
                          replayOnHover
                        />
                      ) : (
                        stat.value
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </RevealBlock>
        </div>
      </section>

      {/* Midnight Kinetic Lineage Strip */}
      <div
        aria-label="Dr. Patrick Scott lineage and credentials highlights"
        className="overflow-hidden border-y border-white/10 bg-[#140424] py-6 sm:py-7"
      >
        <ScrollVelocity
          texts={[
            "35+ YEARS GUIDING TRANSFORMATION · 28TH-GENERATION HUNA KUMU · ",
            "PHD CLINICAL HYPNOTHERAPY · 11 LICENSURES · 50+ YEARS BUDDHISM · ",
          ]}
          velocity={44}
          fontSize="clamp(1.2rem,2.2vw,1.85rem)"
          fontWeight={500}
          color="#FFBC7D"
          fadeEdges
          pauseOnHover
          draggable
          parallaxClassName="py-1.5"
          scrollerClassName="font-serif tracking-[0.12em] !drop-shadow-none"
        />
      </div>

      {/* Full Editorial Biography & Spiritual Lineage — Alabaster Surface */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Editorial Anchor */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SplitWordReveal
                  text="Where Clinical Rigor Meets Ancient Lineage"
                  as="h2"
                  className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-[#18052B] sm:text-5xl"
                />

                <RevealBlock delay={0.14} className="mt-8 border-t border-[#18052B]/12 pt-7">
                  <blockquote>
                    <BlurText
                      text={PATRICK_BIO.hunaProverb}
                      animateBy="words"
                      effect="focus"
                      focusOnHover
                      delay={50}
                      stepDuration={0.36}
                      blur={7}
                      threshold={0.05}
                      className="font-serif text-2xl italic leading-snug text-[#301A50] sm:text-3xl"
                    />
                  </blockquote>
                  <p className="mt-3 text-sm font-medium text-[#68587D]">
                    Ancient Huna Proverb
                  </p>
                </RevealBlock>
              </div>
            </div>

            {/* Right Long-Form Biography (65-75ch readable measure) */}
            <div className="lg:col-span-7">
              <div className="max-w-[68ch] space-y-6 text-base leading-[1.78] text-[#4A3D5C] sm:text-[1.1rem]">
                {PATRICK_BIO.paragraphs.map((paragraph, index) => (
                  <RevealBlock key={index} delay={index * 0.08}>
                    <p
                      className={
                        index === 0
                          ? "text-lg leading-[1.75] text-[#18052B] sm:text-xl"
                          : ""
                      }
                    >
                      {paragraph}
                    </p>
                  </RevealBlock>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Spiritual Lineage & Clinical Mastery Switcher */}
          <div className="mt-20 border-t border-[#18052B]/12 pt-16 sm:mt-24 sm:pt-20">
            <SplitWordReveal
              text="Teachers & Spiritual Lineage"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.15] text-[#18052B] sm:text-4xl"
            />
            <RevealBlock delay={0.1} className="mt-4 max-w-[65ch]">
              <p className="text-base leading-relaxed text-[#4A3D5C] sm:text-lg">
                Decades of direct study with respected masters across Hawaiian
                healing arts, Ayurveda, transpersonal regression, and Buddhist
                practice shape every training and private session.
              </p>
            </RevealBlock>

            <RevealBlock delay={0.14}>
              <LineageExplorer
                teachers={PATRICK_BIO.lineageTeachers}
                proverb={PATRICK_BIO.hunaProverb}
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Credentials, Licensures & Clinical Leadership — Deep Aubergine */}
      <section className="bg-[#220C32] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-3xl">
              <SplitWordReveal
                text="Credentials, Licensures & Clinical Leadership"
                as="h2"
                className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
              />
              <RevealBlock delay={0.12} className="mt-4 max-w-[64ch]">
                <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                  Grounded in over 20 years of higher education, 11 licensures
                  and board certifications, international clinical supervision,
                  and advisory work with global organizations.
                </p>
              </RevealBlock>
            </div>
            <p className="tabular-nums shrink-0 text-sm font-medium text-[#FFBC7D]">
              {PATRICK_CREDENTIALS.length} Core Credentials &amp; Appointments
            </p>
          </div>

          <CredentialsLedger credentials={PATRICK_CREDENTIALS} />
        </div>
      </section>

      {/* Moments Along the Path — Interactive 3D Orbital Showcase */}
      <AboutOrbitalJourney />

      {/* Meet The Team — Editorial Spread on Alabaster */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Meet The Team"
              as="h2"
              className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.12] text-[#18052B] sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-relaxed text-[#4A3D5C] sm:text-lg">
                The dedicated hearts behind Integral Life Systems who guide
                client care, live trainings, and global community outreach.
              </p>
            </RevealBlock>
          </div>

          <div className="mt-16 space-y-20 sm:space-y-28">
            {TEAM_MEMBERS.map((member, index) => {
              const reverse = index % 2 === 1;
              return (
                <article
                  key={member.id}
                  className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
                >
                  <RevealBlock
                    className={`lg:col-span-5 ${
                      reverse ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <TiltSurface
                      maxTilt={4.5}
                      lift={5}
                      glowColor="rgba(255, 188, 125, 0.2)"
                      className="rounded-[24px]"
                    >
                      <ScrollParallaxImage
                        src={member.image}
                        alt={member.imageAlt}
                        speed={20}
                        loading="lazy"
                        className="aspect-[4/5] w-full rounded-[24px] border border-[#18052B]/10 bg-[#E6ECF0] transition-colors duration-500 hover:border-[#FFBC7D]/60"
                        imgClassName="object-top"
                      />
                    </TiltSurface>
                  </RevealBlock>

                  <RevealBlock
                    delay={0.12}
                    className={`lg:col-span-7 ${
                      reverse ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h3 className="font-serif text-3xl font-medium text-[#18052B] sm:text-4xl">
                      {member.name}
                    </h3>
                    <p className="mt-2 text-base font-medium text-[#68587D]">
                      {member.role}
                    </p>
                    <div className="mt-6 max-w-[64ch] space-y-5 text-base leading-[1.78] text-[#4A3D5C] sm:text-[1.0625rem]">
                      {member.paragraphs.map((para, pIdx) => (
                        <p key={pIdx}>{para}</p>
                      ))}
                    </div>
                  </RevealBlock>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter Section — Hawaiian Orchid Lei Image */}
      <NewsletterSection
        variant="dark"
        imageSrc={ABOUT_HERO.orchidLei}
        imageAlt="Hawaiian pink orchid lei representing Aloha and Huna lineage"
        title={NEWSLETTER_CONTENT.heading}
        description={NEWSLETTER_CONTENT.description}
        eliteFormUrl={NEWSLETTER_CONTENT.elite360FormUrl}
      />
    </>
  );
}
