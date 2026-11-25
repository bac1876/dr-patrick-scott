"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronDown, Pause, Play, X } from "lucide-react";
import { HERO_CONTENT, SITE_INFO } from "@/data/site";
import { FEATURED_VIDEOS } from "@/data/media";
import { EASE_EXPO, RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";
import { OrbitRings } from "@/components/OrbitRings";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const triggerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const [isVideoPaused, setIsVideoPaused] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  // Sync background video with reduced-motion preference
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (prefersReducedMotion) {
      video.pause();
      setIsVideoPaused(true);
    } else {
      video.play().catch(() => {
        // Autoplay may be blocked by browser policy; keep poster/frame gracefully
      });
    }
  }, [prefersReducedMotion]);

  // Accessible modal keyboard, focus management & scroll lock
  useEffect(() => {
    if (!isStoryOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const rafId = window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsStoryOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.cancelAnimationFrame(rafId);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown, true);
      triggerBtnRef.current?.focus();
    };
  }, [isStoryOpen]);

  const toggleAmbientVideo = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsVideoPaused(false);
    } else {
      video.pause();
      setIsVideoPaused(true);
    }
  };

  const storyVideo = FEATURED_VIDEOS.hunaShort;

  return (
    <section className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden bg-[#18052B] pt-28 pb-24">
      {/* Full-bleed Hawaii ambient background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_CONTENT.videoSrc}
        poster={HERO_CONTENT.posterSrc}
        autoPlay={!prefersReducedMotion}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Balanced midnight-purple & translucent royal-violet veil for AAA legibility */}
      <div className="hero-veil pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Concentric orbital geometry framing the hero focal axis */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <OrbitRings
          size={780}
          variant="gold"
          opacity={0.26}
          animate={!prefersReducedMotion}
          className="h-[520px] w-[520px] sm:h-[680px] sm:w-[680px] lg:h-[780px] lg:w-[780px]"
        />
      </div>

      {/* Centered Editorial Focal Stack */}
      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center sm:px-8 lg:px-12">
        {/* Circular ILS Emblem anchored inside concentric hairline halo */}
        <RevealBlock immediate delay={0.05} y={14} className="mb-8 sm:mb-10">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-full border border-[#FFBC7D]/40 bg-[#18052B]/70 p-2 sm:h-28 sm:w-28">
            <img
              src={SITE_INFO.brandAssets.logoCircle}
              alt="Integral Life Systems circular emblem"
              className="h-full w-full object-contain"
            />
          </div>
        </RevealBlock>

        {/* Display Headline — Split-word masked rise on immediate mount */}
        <SplitWordReveal
          text={HERO_CONTENT.headline}
          as="h1"
          immediate
          delay={0.14}
          stagger={0.05}
          duration={0.86}
          className="font-display text-3xl font-normal leading-[1.14] tracking-[0.015em] text-white sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem]"
        />

        {/* Editorial Subtitle */}
        <RevealBlock immediate delay={0.48} y={16} className="mt-7 max-w-2xl sm:mt-8">
          <p className="font-sans text-base leading-[1.72] text-[#D8CEE6] sm:text-lg">
            {HERO_CONTENT.subheadline}
          </p>
        </RevealBlock>

        {/* Primary & Secondary Actions */}
        <RevealBlock
          immediate
          delay={0.62}
          y={14}
          className="mt-10 flex flex-wrap items-center justify-center gap-4 sm:mt-11"
        >
          <Link
            href={HERO_CONTENT.primaryCta.href}
            className="group inline-flex items-center gap-3 rounded-full bg-[#F8F7FA] py-2.5 pl-7 pr-2.5 text-sm font-semibold tracking-[0.01em] text-[#18052B] transition-colors duration-300 hover:bg-[#FFBC7D] sm:text-base"
          >
            <span>{HERO_CONTENT.primaryCta.label}</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </span>
          </Link>

          <button
            ref={triggerBtnRef}
            type="button"
            onClick={() => setIsStoryOpen(true)}
            className="group inline-flex items-center gap-3 rounded-full border border-white/35 bg-[#18052B]/65 py-3.5 pl-5 pr-7 text-sm font-medium tracking-[0.01em] text-white transition-colors duration-300 hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:text-base"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-[#FFBC7D] transition-colors duration-300 group-hover:border-[#FFBC7D]">
              <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" strokeWidth={1.5} />
            </span>
            <span>Watch His Story</span>
          </button>
        </RevealBlock>
      </div>

      {/* Bottom Edge: Scroll Cue & Ambient Video Pause Control */}
      <div className="absolute inset-x-0 bottom-6 z-10 mx-auto flex max-w-7xl items-center justify-between px-6 sm:bottom-8 sm:px-8 lg:px-12">
        <div className="w-10" aria-hidden="true" />

        <a
          href="#mission"
          aria-label="Scroll to Mission and Core Values"
          className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#D8CEE6]/85 transition-colors hover:text-[#FFBC7D]"
        >
          <span>Explore</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 group-hover:translate-y-1 ${
              prefersReducedMotion ? "" : "animate-scroll-cue"
            }`}
            strokeWidth={1.5}
          />
        </a>

        <button
          type="button"
          onClick={toggleAmbientVideo}
          aria-label={isVideoPaused ? "Play background video" : "Pause background video"}
          title={isVideoPaused ? "Play background video" : "Pause background video"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#18052B]/70 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D]/60 hover:text-[#FFBC7D]"
        >
          {isVideoPaused ? (
            <Play className="h-4 w-4 translate-x-[1px]" strokeWidth={1.5} />
          ) : (
            <Pause className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Accessible Story Video Lightbox Modal */}
      <AnimatePresence>
        {isStoryOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="hero-story-modal-title"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE_EXPO }}
            onClick={() => setIsStoryOpen(false)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#18052B]/92 p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.32, ease: EASE_EXPO }}
              onClick={(event) => event.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-[24px] border border-white/15 bg-[#220C32]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
                <h2
                  id="hero-story-modal-title"
                  className="font-serif text-xl font-medium text-white sm:text-2xl"
                >
                  {storyVideo.title}
                </h2>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setIsStoryOpen(false)}
                  aria-label="Close video dialog"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#18052B] text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                >
                  <X className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>

              <div className="aspect-video w-full bg-[#18052B]">
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${storyVideo.youtubeId}?autoplay=1&rel=0`}
                  title={storyVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 text-sm text-[#D8CEE6]">
                <p>{storyVideo.description}</p>
                <Link
                  href="/testimonials"
                  onClick={() => setIsStoryOpen(false)}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FFBC7D] transition-colors hover:text-white"
                >
                  <span>Explore all videos</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
