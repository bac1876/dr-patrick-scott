"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

/* =========================================================================
   1. ScrollPhotoMarquee (Adapted from MotionSites `scroll-marquee`)
   Dual counter-scrolling horizontal photo strips driven directly by scroll
   position via refs at 60fps, plus subtle ambient breathing drift.
   ========================================================================= */
export interface MarqueePhotoItem {
  src: string;
  alt: string;
  caption?: string;
}

export interface ScrollPhotoMarqueeProps {
  rowOne: MarqueePhotoItem[];
  rowTwo: MarqueePhotoItem[];
  heading?: string;
  subheading?: string;
  theme?: "dark" | "aubergine";
  className?: string;
}

export function ScrollPhotoMarquee({
  rowOne,
  rowTwo,
  heading,
  subheading,
  theme = "dark",
  className = "",
}: ScrollPhotoMarqueeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const row1Ref = useRef<HTMLDivElement | null>(null);
  const row2Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!section || !r1 || !r2) return;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduce) return;

    let rafId = 0;
    let ambient = 0;
    let currentOffset = 0;
    let visible = true;
    let lastTime = performance.now();

    const computeScrollTarget = () => {
      const rect = section.getBoundingClientRect();
      const progress = window.innerHeight - rect.top;
      return progress * 0.28;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Gentle continuous ambient glide + responsive scroll-scrubbed shift
      ambient = (ambient + dt * 18) % 1600;
      const target = computeScrollTarget();
      currentOffset += (target - currentOffset) * Math.min(1, dt * 8);

      const x1 = -520 + ((currentOffset + ambient) % 1600) * 0.55;
      const x2 = -120 - ((currentOffset + ambient) % 1600) * 0.55;

      r1.style.transform = `translate3d(${x1.toFixed(1)}px, 0, 0)`;
      r2.style.transform = `translate3d(${x2.toFixed(1)}px, 0, 0)`;

      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!rafId && visible) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible) wake();
        else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "160px 0px 160px 0px" }
    );
    observer.observe(section);
    wake();

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const repeatedRowOne = [...rowOne, ...rowOne, ...rowOne];
  const repeatedRowTwo = [...rowTwo, ...rowTwo, ...rowTwo];
  const bgClass = theme === "aubergine" ? "bg-[#220C32]" : "bg-[#140424]";

  return (
    <section
      ref={sectionRef}
      className={`relative w-full overflow-hidden py-16 sm:py-24 ${bgClass} ${className}`}
    >
      {(heading || subheading) && (
        <div className="mx-auto mb-10 max-w-7xl px-6 sm:mb-12 sm:px-8 lg:px-12">
          {heading && (
            <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.12] text-white sm:text-5xl">
              {heading}
            </h2>
          )}
          {subheading && (
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
              {subheading}
            </p>
          )}
        </div>
      )}

      {/* Soft side fades so photos emerge seamlessly out of midnight violet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-32"
        style={{
          background:
            theme === "aubergine"
              ? "linear-gradient(90deg, #220C32 0%, transparent 100%)"
              : "linear-gradient(90deg, #140424 0%, transparent 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-32"
        style={{
          background:
            theme === "aubergine"
              ? "linear-gradient(270deg, #220C32 0%, transparent 100%)"
              : "linear-gradient(270deg, #140424 0%, transparent 100%)",
        }}
      />

      <div className="flex flex-col gap-4">
        <div className="w-full overflow-hidden">
          <div
            ref={row1Ref}
            className="flex w-max gap-4 will-change-transform"
          >
            {repeatedRowOne.map((photo, idx) => (
              <figure
                key={`r1-${idx}-${photo.src}`}
                className="group relative h-[210px] w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-[#1D0830] sm:h-[260px] sm:w-[400px]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {photo.caption && (
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140424]/90 via-[#140424]/45 to-transparent px-4 pb-3 pt-8 text-xs font-medium text-[#EFE9DF]">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden">
          <div
            ref={row2Ref}
            className="flex w-max gap-4 will-change-transform"
          >
            {repeatedRowTwo.map((photo, idx) => (
              <figure
                key={`r2-${idx}-${photo.src}`}
                className="group relative h-[210px] w-[320px] shrink-0 overflow-hidden rounded-2xl border border-white/12 bg-[#1D0830] sm:h-[260px] sm:w-[400px]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                {photo.caption && (
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#140424]/90 via-[#140424]/45 to-transparent px-4 pb-3 pt-8 text-xs font-medium text-[#EFE9DF]">
                    {photo.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   2. StickyChapterDeck (Adapted from MotionSites `nimbus-sticky-cards`)
   Scroll-driven sticky layered chapter stack with clickable left rail tabs
   and clip-path header-strip stacking. Falls back cleanly on small screens.
   ========================================================================= */
export interface StickyDeckItem {
  id: string;
  tabLabel: string;
  title: string;
  subtitle?: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  metaNote?: string;
  ctaLabel?: string;
  ctaHref?: string;
  external?: boolean;
}

export interface StickyChapterDeckProps {
  heading: string;
  subheading?: string;
  items: StickyDeckItem[];
  className?: string;
}

export function StickyChapterDeck({
  heading,
  subheading,
  items,
  className = "",
}: StickyChapterDeckProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia("(min-width: 1024px)");
    const mqReduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setIsDesktop(mqDesktop.matches);
      setReducedMotion(mqReduce.matches);
    };
    sync();
    mqDesktop.addEventListener("change", sync);
    mqReduce.addEventListener("change", sync);
    return () => {
      mqDesktop.removeEventListener("change", sync);
      mqReduce.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!isDesktop || reducedMotion || items.length <= 1) return;
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;

    const collapsedHeight = 76;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const maxIdx = items.length - 1;
      const rawIndex = progress * maxIdx;
      const nearest = Math.min(maxIdx, Math.max(0, Math.round(rawIndex)));
      setActiveIndex(nearest);

      const stackHeight = stack.clientHeight || Math.round(window.innerHeight * 0.74);

      const positions = items.map((_, idx) => {
        if (idx === 0) return 0;
        const seg = Math.min(1, Math.max(0, rawIndex - (idx - 1)));
        const startY = stackHeight + collapsedHeight;
        const endY = idx * collapsedHeight;
        return Math.round(startY + (endY - startY) * seg);
      });

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const y = positions[idx] ?? 0;
        const nextY = positions[idx + 1];
        const visibleHeight =
          typeof nextY === "number"
            ? Math.max(collapsedHeight, Math.min(stackHeight, nextY + 2))
            : stackHeight;
        const clipBottom = Math.max(0, stackHeight - visibleHeight);

        card.style.transform = `translate3d(0, ${y}px, 0)`;
        card.style.clipPath = `inset(0 0 ${clipBottom}px 0 round 24px)`;
        card.style.zIndex = String(idx + 1);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [isDesktop, reducedMotion, items]);

  const jumpTo = (index: number) => {
    if (!isDesktop || reducedMotion) {
      setActiveIndex(index);
      return;
    }
    const section = sectionRef.current;
    if (!section || items.length <= 1) return;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
    const target = sectionTop + (index / (items.length - 1)) * scrollable;
    const lenis = (window as Window & { __lenis?: { scrollTo: (y: number, opts?: { duration?: number }) => void } }).__lenis;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.05 });
    } else {
      window.scrollTo({ top: target, behavior: "smooth" });
    }
  };

  // Mobile / reduced-motion clean interactive stacked fallback
  if (!isDesktop || reducedMotion) {
    return (
      <section className={`bg-[#140424] py-20 text-white sm:py-24 ${className}`}>
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <h2 className="font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.12] text-white sm:text-5xl">
            {heading}
          </h2>
          {subheading && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#D8CEE6]">
              {subheading}
            </p>
          )}
          <div className="mt-10 space-y-6">
            {items.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-[24px] border border-white/14 bg-[#220C32]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#18052B]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-medium text-white sm:text-3xl">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="mt-1.5 font-serif text-lg italic text-[#FFBC7D]">
                      {item.subtitle}
                    </p>
                  )}
                  <p className="mt-4 text-sm leading-[1.72] text-[#D8CEE6] sm:text-base">
                    {item.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-sm text-[#EFE9DF]">
                    {item.highlights.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBC7D]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  {item.ctaLabel && item.ctaHref && (
                    <div className="mt-6">
                      <a
                        href={item.ctaHref}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FFBC7D] px-5 py-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-white"
                      >
                        <span>{item.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      style={{ minHeight: `${Math.max(260, items.length * 105)}vh` }}
      className={`relative border-t border-white/10 bg-[#140424] text-white ${className}`}
    >
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden px-6 pt-28 pb-8 sm:px-8 lg:px-12">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-start gap-10">
          {/* Left Sticky Rail Header + Clickable Chapter Tabs */}
          <div className="col-span-4 flex flex-col justify-between pt-2">
            <div>
              <h2 className="font-serif text-4xl font-medium tracking-[-0.015em] leading-[1.1] text-white xl:text-[2.85rem]">
                {heading}
              </h2>
              {subheading && (
                <p className="mt-4 max-w-sm text-sm leading-[1.7] text-[#D8CEE6] xl:text-base">
                  {subheading}
                </p>
              )}
            </div>

            <div
              role="tablist"
              aria-label={heading}
              className="mt-10 flex flex-col gap-3 border-t border-white/12 pt-7"
            >
              {items.map((item, idx) => {
                const isActive = activeIndex === idx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => jumpTo(idx)}
                    className={`group flex items-center gap-3 py-1.5 text-left transition-all duration-200 ${
                      isActive
                        ? "translate-x-1 text-[#FFBC7D]"
                        : "text-[#B5A6CA]/75 hover:text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 shrink-0 rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-125 bg-[#FFBC7D]"
                          : "bg-white/25 group-hover:bg-white/60"
                      }`}
                    />
                    <span className="font-serif text-lg font-medium tracking-[0.01em]">
                      {item.tabLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Layered Scroll-Driven Card Stack */}
          <div
            ref={stackRef}
            className="relative col-span-8 h-[min(74vh,640px)] overflow-hidden"
            aria-live="polite"
          >
            {items.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                style={{
                  transform: idx === 0 ? "translate3d(0, 0px, 0)" : "translate3d(0, 100%, 0)",
                }}
                className="absolute inset-0 grid grid-cols-12 overflow-hidden rounded-[24px] border border-[#FFBC7D]/25 bg-[#220C32] will-change-transform"
              >
                {/* Top Header Strip (Always visible even when stacked beneath next card) */}
                <div className="col-span-12 flex h-[76px] items-center justify-between border-b border-white/10 bg-[#1B082D] px-7">
                  <div className="flex items-baseline gap-4 min-w-0">
                    <h3 className="truncate font-serif text-2xl font-medium text-white">
                      {item.title}
                    </h3>
                    {item.subtitle && (
                      <span className="hidden truncate font-serif text-base italic text-[#FFBC7D] xl:inline">
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                  {item.metaNote && (
                    <span className="shrink-0 text-xs font-medium text-[#D8CEE6] tabular-nums">
                      {item.metaNote}
                    </span>
                  )}
                </div>

                {/* Left Editorial Body */}
                <div className="col-span-7 flex flex-col justify-between p-7">
                  <div>
                    <p className="text-sm leading-[1.72] text-[#E2D8EE] xl:text-base">
                      {item.description}
                    </p>
                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-sm text-[#EFE9DF]">
                      {item.highlights.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBC7D]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {item.ctaLabel && item.ctaHref && (
                    <div className="pt-5">
                      <a
                        href={item.ctaHref}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="group inline-flex items-center gap-2.5 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                      >
                        <span>{item.ctaLabel}</span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </span>
                      </a>
                    </div>
                  )}
                </div>

                {/* Right Authentic Visual Panel */}
                <div className="col-span-5 relative h-full overflow-hidden border-l border-white/10 bg-[#140424]">
                  <img
                    src={item.image}
                    alt={item.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140424]/55 via-transparent to-transparent"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
