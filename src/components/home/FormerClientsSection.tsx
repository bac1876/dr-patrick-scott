"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowRight } from "lucide-react";
import { FORMER_CLIENTS_SECTION, SITE_INFO } from "@/data/site";
import { EASE_EXPO, RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import CountUp from "@/components/reactbits/CountUp";
import BlurText from "@/components/reactbits/BlurText";

interface CredentialStat {
  target: number;
  suffix: string;
  label: string;
}

const AUTHORITY_CREDENTIALS: CredentialStat[] = [
  { target: 35, suffix: "+", label: "Years Guiding Transformation" },
  { target: 11, suffix: "", label: "Licensures & Certifications" },
  { target: 28, suffix: "th", label: "Generation Huna Lineage" },
  { target: 50, suffix: "+", label: "Years Buddhist Practice" },
];

export function FormerClientsSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const figureRef = useRef<HTMLDivElement | null>(null);
  const [isPhotoHovered, setIsPhotoHovered] = useState(false);

  // Scroll-linked vertical parallax for Dr. Patrick's Ohana patio portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  // Interactive 3D tilt + specular gold sheen on hover
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(40);

  const rotateX = useSpring(rawRotateX, { stiffness: 210, damping: 24, mass: 0.65 });
  const rotateY = useSpring(rawRotateY, { stiffness: 210, damping: 24, mass: 0.65 });
  const glowX = useSpring(rawGlowX, { stiffness: 220, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 220, damping: 28 });

  const photoSheen = useMotionTemplate`radial-gradient(360px circle at ${glowX}% ${glowY}%, rgba(255, 188, 125, 0.22) 0%, rgba(168, 128, 232, 0.1) 42%, transparent 74%)`;

  const handlePhotoMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !figureRef.current) return;
    const rect = figureRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 12);
    rawRotateX.set((0.5 - py) * 10);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  const handlePhotoLeave = () => {
    setIsPhotoHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#220C32] py-24 text-white sm:py-32 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Executive Authority Copy, Kinetic Credentials Ledger & Client Wordmarks */}
          <div className="lg:col-span-7">
            <SplitWordReveal
              text={FORMER_CLIENTS_SECTION.title}
              as="h2"
              className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]"
            />

            <div className="mt-7 max-w-2xl">
              <BlurText
                text={FORMER_CLIENTS_SECTION.description}
                animateBy="words"
                effect="blur"
                delay={28}
                stepDuration={0.3}
                blur={6}
                distance={14}
                threshold={0.05}
                className="font-sans text-lg leading-[1.7] text-[#D8CEE6] sm:text-xl"
              />
            </div>

            {/* Kinetic Gold-Illuminated Credentials Ledger */}
            <RevealBlock delay={0.2} className="mt-10">
              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-y border-white/12 py-7 sm:grid-cols-4">
                {AUTHORITY_CREDENTIALS.map((stat, idx) => (
                  <div key={stat.label} className="group">
                    <dt className="font-display text-2xl font-normal text-[#FFBC7D] tabular-nums transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-3xl">
                      <CountUp
                        to={stat.target}
                        from={0}
                        suffix={stat.suffix}
                        mode="roll"
                        easing="expo"
                        duration={1.45}
                        delay={idx * 0.08}
                        replayOnHover
                      />
                    </dt>
                    <dd className="mt-1.5 text-xs leading-snug text-[#B5A6CA] transition-colors duration-300 group-hover:text-[#D8CEE6] sm:text-sm">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealBlock>

            {/* 4 Former Client Vector Marks — Inverted crisp white on deep aubergine */}
            <RevealBlock delay={0.28} className="mt-10">
              <div className="grid grid-cols-2 items-center gap-8 sm:grid-cols-4">
                {FORMER_CLIENTS_SECTION.clients.map((client) => (
                  <div
                    key={client.name}
                    className="group flex h-14 items-center justify-start sm:justify-center"
                  >
                    <img
                      src={client.logo}
                      alt={client.alt}
                      loading="lazy"
                      className="max-h-9 w-auto max-w-[140px] object-contain brightness-0 invert opacity-85 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock delay={0.34} className="mt-10">
              <Link
                href="/work-with-me"
                className="group inline-flex items-center gap-2.5 text-sm font-semibold tracking-[0.02em] text-[#FFBC7D] transition-colors hover:text-white sm:text-base"
              >
                <span>Explore Executive Coaching &amp; Breakthroughs</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </RevealBlock>
          </div>

          {/* Right: Dr. Patrick's Candid Ohana Patio Craft Photograph with 3D Tilt & Scroll Parallax */}
          <RevealBlock delay={0.18} className="lg:col-span-5">
            <div
              ref={figureRef}
              onMouseMove={handlePhotoMove}
              onMouseEnter={() => setIsPhotoHovered(true)}
              onMouseLeave={handlePhotoLeave}
              style={{ perspective: 1100 }}
            >
              <motion.figure
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformStyle: "preserve-3d",
                      }
                }
                className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#18052B] transition-colors duration-300 hover:border-[#FFBC7D]/50"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <motion.img
                    src="/assets/images/home-one-on-one-pathway.jpg"
                    alt="Dr. Patrick Scott crafting traditional Hawaiian bamboo print on an Ohana patio"
                    loading="lazy"
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { y: imageParallaxY }
                    }
                    className="h-full w-full scale-[1.12] object-cover object-top will-change-transform"
                  />
                  {!prefersReducedMotion && (
                    <motion.div
                      aria-hidden="true"
                      style={{ background: photoSheen }}
                      animate={{ opacity: isPhotoHovered ? 1 : 0 }}
                      transition={{ duration: 0.3, ease: EASE_EXPO }}
                      className="pointer-events-none absolute inset-0"
                    />
                  )}
                </div>

                <figcaption
                  className="flex flex-col gap-1 px-6 py-5"
                  style={
                    prefersReducedMotion
                      ? undefined
                      : { transform: "translateZ(18px)" }
                  }
                >
                  <span className="font-serif text-lg font-medium text-white">
                    {SITE_INFO.name}
                  </span>
                  <span className="text-sm text-[#B5A6CA]">
                    {SITE_INFO.credentials} · Founder, {SITE_INFO.organization}
                  </span>
                </figcaption>
              </motion.figure>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
