import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, Quote } from "lucide-react";
import {
  TESTIMONIALS_PAGE_COPY,
  TESTIMONIAL_VIDEOS,
  WRITTEN_TESTIMONIALS,
} from "@/data/media";
import { SITE_INFO } from "@/data/site";
import {
  RevealBlock,
  SplitWordReveal,
} from "@/components/MotionPrimitives";
import { AmbientManaCanvas, TiltSurface } from "@/components/SubpagePrimitives";
import { OrbitRings } from "@/components/OrbitRings";
import { TestimonialVideoTheater } from "@/components/stories/TestimonialVideoTheater";
import { TestimonialSubmissionForm } from "@/components/stories/TestimonialSubmissionForm";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import LightRays from "@/components/reactbits/LightRays";
import ScrollVelocity from "@/components/reactbits/ScrollVelocity";
import CurvedLoop from "@/components/reactbits/CurvedLoop";

export const metadata: Metadata = {
  title: "Voices of Transformation & Client Testimonials",
  description:
    "Watch 9 candid client video testimonials and read stories of transformation from Dr. Patrick Scott's Huna, STFU!, Ho'o Ku'u, and private coaching students.",
};

export default function TestimonialsPage() {
  return (
    <>
      {/* Hero — Midnight Violet with LightRays */}
      <section className="relative overflow-hidden bg-[#18052B] pt-32 pb-20 sm:pt-40 sm:pb-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <LightRays
            raysColor="#FFBC7D"
            raysOrigin="top-center"
            opacity={0.34}
            lightSpread={1.1}
          />
        </div>
        <AmbientManaCanvas density="medium" />
        <div className="pointer-events-none absolute -top-28 right-[-10%] opacity-45">
          <OrbitRings size={580} variant="light" animate />
        </div>
        <div className="pointer-events-none absolute -bottom-36 left-[-10%] opacity-30">
          <OrbitRings size={460} variant="gold" animate />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <SplitWordReveal
              text="Voices of Transformation"
              as="h1"
              immediate
              className="font-display text-4xl font-normal tracking-[0.015em] leading-[1.12] text-white sm:text-5xl lg:text-[3.75rem]"
            />

            <div className="mt-6 max-w-[62ch]">
              <BlurText
                text={TESTIMONIALS_PAGE_COPY.subtitle}
                animateBy="words"
                effect="blur"
                trigger="load"
                delay={28}
                stepDuration={0.32}
                blur={6}
                distance={14}
                className="text-base leading-[1.75] text-[#D8CEE6] sm:text-lg"
              />
            </div>

            <RevealBlock
              immediate
              delay={0.22}
              className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#B5A6CA]"
            >
              <span className="tabular-nums font-medium text-[#FFBC7D]">
                {TESTIMONIAL_VIDEOS.length} Video Testimonials
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="tabular-nums font-medium text-white">
                {WRITTEN_TESTIMONIALS.length} Featured Written Stories
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <a
                href="#share-your-story"
                className="font-medium text-white underline hover:text-[#FFBC7D]"
              >
                Share Your Experience
              </a>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Warm Kinetic Community Strip */}
      <div
        aria-label="Client transformation themes"
        className="overflow-hidden border-y border-white/10 bg-[#140424] py-5 sm:py-6"
      >
        <ScrollVelocity
          texts={[
            "REAL BREAKTHROUGHS · PROFOUND CLARITY · PURE ALOHA · LASTING RELEASE · AUTHENTIC MASTERY · ",
          ]}
          velocity={40}
          fontSize="clamp(1.15rem,2.1vw,1.75rem)"
          fontWeight={500}
          color="#FFBC7D"
          fadeEdges
          pauseOnHover
          draggable
          scrollerClassName="font-serif tracking-[0.12em] !drop-shadow-none"
        />
      </div>

      {/* Interactive 9-Video Testimonial Theater — Deep Aubergine */}
      <section className="bg-[#220C32] py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-2xl">
            <SplitWordReveal
              text="Client Video Stories"
              as="h2"
              className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] text-white sm:text-5xl"
            />
            <RevealBlock delay={0.1} className="mt-4">
              <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                Select any student from the playlist to hear firsthand how Huna,
                STFU!, and Ho&apos;o Ku&apos;u reshaped their intuition,
                clarity, and daily life.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.16}>
            <TestimonialVideoTheater videos={TESTIMONIAL_VIDEOS} />
          </RevealBlock>
        </div>
      </section>

      {/* Golden Kinetic Wave Ribbon */}
      <div
        aria-label="Programs and healing modalities"
        className="overflow-hidden border-y border-white/10 bg-[#18052B] py-6 sm:py-8 [&>div]:min-h-0!"
      >
        <CurvedLoop
          shape="wave"
          curveAmount={55}
          speed={0.95}
          scrollBoost={2}
          interactive
          pauseOnHover
          color="#FFBC7D"
          separator="✦"
          fontSize={42}
          fontWeight={500}
          letterSpacing={3}
          edgeFade={0.14}
          className="font-serif"
          marqueeText="HUNA ✦ STFU! ✦ HO'O KU'U ✦ CHAKRA CLEARING ✦ PRIVATE BREAKTHROUGHS ✦ INTEGRAL LIFE SYSTEMS"
        />
      </div>

      {/* Written Client Stories — Editorial Pull-Quote Spread on Alabaster */}
      <section className="bg-[#F8F7FA] py-20 text-[#18052B] sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Written Stories From Our Community"
              as="h2"
              className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.12] text-[#18052B] sm:text-5xl"
            />
          </div>

          <div className="mt-14 space-y-6">
            {WRITTEN_TESTIMONIALS.map((item, idx) => (
              <RevealBlock key={item.id} delay={Math.min(idx * 0.06, 0.25)}>
                <TiltSurface
                  maxTilt={3}
                  lift={4}
                  glowColor="rgba(255, 188, 125, 0.2)"
                  className="rounded-[24px]"
                >
                  <article className="group grid grid-cols-1 gap-6 rounded-[24px] border border-[#18052B]/10 bg-white p-8 transition-all duration-500 hover:border-[#FFBC7D] hover:shadow-[0_22px_46px_-24px_rgba(24,5,43,0.18),0_0_0_1px_rgba(255,188,125,0.45)] sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
                    {/* Author Attribution */}
                    <div className="lg:col-span-4">
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#18052B]/12 bg-[#F8F7FA] text-[#301A50] transition-colors duration-300 group-hover:border-[#FFBC7D] group-hover:bg-[#18052B] group-hover:text-[#FFBC7D]">
                          <Quote className="h-4 w-4" strokeWidth={1.5} />
                        </span>
                        <div>
                          <h3 className="font-serif text-2xl font-medium text-[#18052B]">
                            {item.author}
                          </h3>
                          <p className="text-sm font-medium text-[#68587D]">
                            {item.program}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Large Cormorant Garamond Pull Quote */}
                    <div className="lg:col-span-8">
                      <blockquote className="max-w-[54ch] font-serif text-2xl font-normal italic leading-[1.38] text-[#18052B] sm:text-3xl lg:text-[2.1rem]">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                    </div>
                  </article>
                </TiltSurface>
              </RevealBlock>
            ))}
          </div>

          <RevealBlock
            delay={0.15}
            className="mt-12 flex flex-wrap items-center justify-between gap-4"
          >
            <p className="text-base text-[#4A3D5C]">
              Ready to write your own chapter with Dr. Patrick Scott?
            </p>
            <Magnet padding={40} magnetStrength={4} maxOffset={8} scale={1.02}>
              <Link
                href="/work-with-me"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#18052B] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
              >
                <span>Explore 1-on-1 Coaching &amp; Programs</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </Magnet>
          </RevealBlock>
        </div>
      </section>

      {/* Share Your Story Form — Midnight Violet */}
      <section
        id="share-your-story"
        className="scroll-mt-24 bg-[#18052B] py-20 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SplitWordReveal
                text={TESTIMONIALS_PAGE_COPY.shareCtaHeading}
                as="h2"
                className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.12] text-white sm:text-5xl"
              />
              <RevealBlock delay={0.12} className="mt-5 max-w-[46ch]">
                <p className="text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                  {TESTIMONIALS_PAGE_COPY.shareCtaBody} Your reflections inspire
                  others who are standing right where you once stood.
                </p>
              </RevealBlock>

              <RevealBlock delay={0.2} className="mt-8 border-t border-white/12 pt-7">
                <p className="text-sm text-[#B5A6CA]">
                  Prefer to send a video clip or message directly?
                </p>
                <a
                  href={`mailto:${SITE_INFO.email}?subject=My%20Testimonial%20for%20Dr.%20Patrick%20Scott`}
                  className="mt-3 inline-flex items-center gap-2.5 text-base font-medium text-[#FFBC7D] hover:text-white"
                >
                  <Mail className="h-4 w-4" strokeWidth={1.75} />
                  <span>{SITE_INFO.email}</span>
                </a>
              </RevealBlock>
            </div>

            <RevealBlock delay={0.14} className="lg:col-span-7">
              <TestimonialSubmissionForm />
            </RevealBlock>
          </div>
        </div>
      </section>
    </>
  );
}
