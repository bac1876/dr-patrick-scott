"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  MoveHorizontal,
  X,
} from "lucide-react";
import { MEDIA_MOSAIC_PHOTOS, type MosaicPhoto } from "@/data/media";
import { TOTAL_ARCHIVE_PHOTOS } from "@/data/galleries";
import { EASE_EXPO, RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";

interface IndexedPhoto {
  photo: MosaicPhoto;
  canonicalIndex: number;
}

const INDEXED_PHOTOS: IndexedPhoto[] = MEDIA_MOSAIC_PHOTOS.map((photo, index) => ({
  photo,
  canonicalIndex: index,
}));

const TOP_RIBBON_PHOTOS = INDEXED_PHOTOS.slice(0, 10);
const BOTTOM_RIBBON_PHOTOS = INDEXED_PHOTOS.slice(10);

interface RibbonPhotoFrameProps {
  item: IndexedPhoto;
  isDraggingRibbon: boolean;
  isDuplicate?: boolean;
  onSelect: () => void;
}

function RibbonPhotoFrame({
  item,
  isDraggingRibbon,
  isDuplicate = false,
  onSelect,
}: RibbonPhotoFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawLiftY = useMotionValue(0);
  const rawGlowX = useMotionValue(50);
  const rawGlowY = useMotionValue(40);

  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24, mass: 0.55 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24, mass: 0.55 });
  const liftY = useSpring(rawLiftY, { stiffness: 280, damping: 26 });
  const glowX = useSpring(rawGlowX, { stiffness: 240, damping: 28 });
  const glowY = useSpring(rawGlowY, { stiffness: 240, damping: 28 });

  const goldSheen = useMotionTemplate`radial-gradient(240px circle at ${glowX}% ${glowY}%, rgba(255, 188, 125, 0.2) 0%, rgba(164, 126, 232, 0.08) 44%, transparent 74%)`;

  const resetTilt = useCallback(() => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawLiftY.set(0);
  }, [rawLiftY, rawRotateX, rawRotateY]);

  useEffect(() => {
    if (isDraggingRibbon) {
      resetTilt();
    }
  }, [isDraggingRibbon, resetTilt]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingRibbon || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 9);
    rawRotateX.set((0.5 - py) * 7.5);
    rawLiftY.set(-6);
    rawGlowX.set(px * 100);
    rawGlowY.set(py * 100);
  };

  return (
    <div
      ref={frameRef}
      onPointerEnter={() => {
        if (!isDraggingRibbon) {
          setHovered(true);
          rawLiftY.set(-6);
        }
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ perspective: 900 }}
      className="shrink-0"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          y: liftY,
          transformStyle: "preserve-3d",
        }}
        className={`rounded-2xl transition-shadow duration-500 ${
          hovered
            ? "shadow-[0_22px_38px_-18px_rgba(8,2,18,0.8)]"
            : "shadow-[0_12px_24px_-18px_rgba(8,2,18,0.45)]"
        }`}
      >
        <button
          type="button"
          tabIndex={isDuplicate ? -1 : undefined}
          onClick={onSelect}
          aria-label={`Open photo: ${item.photo.alt}`}
          className="group relative block h-[205px] w-[280px] overflow-hidden rounded-2xl border border-white/12 bg-[#220C32] text-left transition-colors duration-300 hover:border-[#FFBC7D]/45 focus-visible:border-[#FFBC7D] sm:h-[248px] sm:w-[350px]"
        >
          <img
            src={item.photo.src}
            alt={item.photo.alt}
            loading="eager"
            draggable={false}
            className="h-full w-full select-none object-cover object-[center_22%] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          {/* Subtle pointer-tracking warm Hawaiian-gold sheen */}
          <motion.div
            aria-hidden="true"
            style={{ background: goldSheen }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3, ease: EASE_EXPO }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Luminous top Hawaiian-gold hairline rim on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{
              background:
                "linear-gradient(90deg, transparent 10%, rgba(255, 188, 125, 0.8) 50%, transparent 90%)",
            }}
          />

          {/* Protective dark gradient scrim along bottom edge on hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#140424]/88 via-[#140424]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          {/* Understated floating location / event caption pill along bottom edge */}
          <div className="pointer-events-none absolute inset-x-3.5 bottom-3 flex items-center justify-between gap-2 translate-y-2 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100">
            <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-[#140424]/92 px-3 py-1 text-[11px] font-medium tracking-[0.02em] text-[#EFE9DF]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBC7D]"
              />
              <span className="truncate">{item.photo.event}</span>
            </span>

            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#140424]/92 text-[#FFBC7D]"
            >
              <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </div>
        </button>
      </motion.div>
    </div>
  );
}

interface KineticRibbonProps {
  items: IndexedPhoto[];
  direction: 1 | -1;
  baseSpeed: number;
  smoothVelocity: MotionValue<number>;
  onSelectPhoto: (index: number) => void;
  onDragStateChange: (dragging: boolean) => void;
}

function KineticRibbon({
  items,
  direction,
  baseSpeed,
  smoothVelocity,
  onSelectPhoto,
  onDragStateChange,
}: KineticRibbonProps) {
  const firstSetRef = useRef<HTMLDivElement | null>(null);
  const setWidthRef = useRef<number>(0);

  const x = useMotionValue(0);
  const offsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const hoverFactorRef = useRef<number>(1);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragLastXRef = useRef<number>(0);
  const dragMovedRef = useRef<boolean>(false);
  const dragVelocityRef = useRef<number>(0);

  const [grabbing, setGrabbing] = useState(false);

  const skewX = useTransform(
    smoothVelocity,
    [-2600, 0, 2600],
    direction > 0 ? [-4.2, 0, 4.2] : [4.2, 0, -4.2]
  );

  // Measure the width of one full set of cards for seamless modulo wrapping
  useEffect(() => {
    const el = firstSetRef.current;
    if (!el) return;

    const measure = () => {
      const width = el.scrollWidth;
      if (width > 0) {
        setWidthRef.current = width;
        if (offsetRef.current === 0 && direction > 0) {
          offsetRef.current = -width / 2;
          x.set(offsetRef.current);
        }
      }
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [direction, x]);

  const wrapOffset = useCallback((value: number) => {
    const width = setWidthRef.current;
    if (width <= 0) return value;
    let wrapped = value % width;
    if (wrapped > 0) wrapped -= width;
    return wrapped;
  }, []);

  useAnimationFrame((_, delta) => {
    const width = setWidthRef.current;
    if (width <= 0) return;

    const dt = Math.min(delta, 48) / 1000;

    // Ease drift speed smoothly down on hover
    const targetHover = isHoveredRef.current ? 0.05 : 1;
    hoverFactorRef.current += (targetHover - hoverFactorRef.current) * 0.08;

    if (!isDraggingRef.current) {
      // Base drift + vertical scroll velocity boost + decaying drag inertia
      const scrollVel = smoothVelocity.get();
      const scrollBoost = (scrollVel / 18) * direction;
      const drift = baseSpeed * direction * hoverFactorRef.current;
      const step = (drift + scrollBoost) * dt + dragVelocityRef.current;

      dragVelocityRef.current *= 0.92;
      if (Math.abs(dragVelocityRef.current) < 0.04) {
        dragVelocityRef.current = 0;
      }

      offsetRef.current = wrapOffset(offsetRef.current + step);
      x.set(offsetRef.current);
    }
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = event.clientX;
    dragLastXRef.current = event.clientX;
    dragVelocityRef.current = 0;
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - dragLastXRef.current;
    dragLastXRef.current = event.clientX;

    // Deferred 8px pointer capture so quick clicks ALWAYS open the fullscreen Lightbox reliably
    if (!dragMovedRef.current && Math.abs(event.clientX - dragStartXRef.current) > 8) {
      dragMovedRef.current = true;
      setGrabbing(true);
      onDragStateChange(true);
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }

    if (dragMovedRef.current) {
      dragVelocityRef.current = dx * 0.85;
      offsetRef.current = wrapOffset(offsetRef.current + dx);
      x.set(offsetRef.current);
    }
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setGrabbing(false);
    onDragStateChange(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleCardSelect = useCallback(
    (canonicalIndex: number) => {
      if (dragMovedRef.current) return;
      onSelectPhoto(canonicalIndex);
    },
    [onSelectPhoto]
  );

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`select-none overflow-hidden py-3 ${
        grabbing ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ touchAction: "pan-y" }}
    >
      <motion.div
        style={{ x, skewX }}
        className="flex w-max will-change-transform"
      >
        <div ref={firstSetRef} className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
          {items.map((item) => (
            <RibbonPhotoFrame
              key={`a-${item.photo.id}`}
              item={item}
              isDraggingRibbon={grabbing}
              onSelect={() => handleCardSelect(item.canonicalIndex)}
            />
          ))}
        </div>
        <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4 sm:gap-5 sm:pr-5">
          {items.map((item) => (
            <RibbonPhotoFrame
              key={`b-${item.photo.id}`}
              item={item}
              isDraggingRibbon={grabbing}
              isDuplicate
              onSelect={() => handleCardSelect(item.canonicalIndex)}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function MomentumPhotoRail() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 46,
    stiffness: 320,
    mass: 0.5,
  });

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev - 1 + MEDIA_MOSAIC_PHOTOS.length) % MEDIA_MOSAIC_PHOTOS.length;
    });
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return (prev + 1) % MEDIA_MOSAIC_PHOTOS.length;
    });
  }, []);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const lenis = (
      window as Window & {
        __lenis?: { stop?: () => void; start?: () => void };
      }
    ).__lenis;
    lenis?.stop?.();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        showPrev();
      } else if (event.key === "ArrowRight") {
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      lenis?.start?.();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto =
    lightboxIndex !== null ? MEDIA_MOSAIC_PHOTOS[lightboxIndex] : null;

  return (
    <section className="relative overflow-hidden bg-[#18052B] py-24 text-white sm:py-32 lg:py-36">
      {/* Subtle radial plum & warm gold ambient luminescence */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 56% at 50% 52%, rgba(56, 26, 94, 0.44) 0%, rgba(24, 5, 43, 0) 74%)",
        }}
      />

      {/* Editorial Header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Inside the Gatherings"
              as="h2"
              className="font-serif text-4xl font-medium leading-[1.08] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]"
            />
            <RevealBlock delay={0.12} className="mt-4">
              <p className="font-sans text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                Real moments from Huna initiations, STFU! workshops, and Realm Travels
                immersions across Hawaiʻi, San Diego, and Las Vegas.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.18}>
            <Link
              href="/media"
              className="group inline-flex items-center gap-2.5 rounded-full border border-[#FFBC7D]/45 bg-[#220C32] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:border-[#FFBC7D] hover:bg-[#301A50]"
            >
              <span className="tabular-nums">
                Explore All {TOTAL_ARCHIVE_PHOTOS} Event Photos
              </span>
              <ArrowRight
                className="h-4 w-4 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.85}
              />
            </Link>
          </RevealBlock>
        </div>
      </div>

      {/* Counter-Drifting Momentum Ribbons (or accessible scrollable filmstrip under reduced motion) */}
      <div className="relative z-10 mt-12 sm:mt-14">
        {prefersReducedMotion ? (
          <div className="mx-auto max-w-7xl space-y-5 px-6 sm:px-8 lg:px-12">
            {[TOP_RIBBON_PHOTOS, BOTTOM_RIBBON_PHOTOS].map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3"
              >
                {row.map((item) => (
                  <button
                    key={item.photo.id}
                    type="button"
                    onClick={() => openLightbox(item.canonicalIndex)}
                    aria-label={`Open photo: ${item.photo.alt}`}
                    className="group relative h-[205px] w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/12 bg-[#220C32] text-left transition-colors hover:border-[#FFBC7D]/45 sm:h-[240px] sm:w-[340px]"
                  >
                    <img
                      src={item.photo.src}
                      alt={item.photo.alt}
                      loading="eager"
                      className="h-full w-full object-cover object-[center_22%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#140424]/88 to-transparent"
                    />
                    <span className="pointer-events-none absolute bottom-3 left-3.5 inline-flex max-w-[calc(100%-1.75rem)] items-center gap-2 rounded-full bg-[#140424]/92 px-3 py-1 text-[11px] font-medium text-[#EFE9DF]">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBC7D]"
                      />
                      <span className="truncate">{item.photo.event}</span>
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        ) : (
          <div className="relative space-y-2 sm:space-y-3">
            {/* Soft Midnight Edge Fade Vignettes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#18052B] to-transparent sm:w-24 lg:w-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#18052B] to-transparent sm:w-24 lg:w-32"
            />

            <KineticRibbon
              items={TOP_RIBBON_PHOTOS}
              direction={-1}
              baseSpeed={34}
              smoothVelocity={smoothVelocity}
              onSelectPhoto={openLightbox}
              onDragStateChange={setIsScrubbing}
            />
            <KineticRibbon
              items={BOTTOM_RIBBON_PHOTOS}
              direction={1}
              baseSpeed={28}
              smoothVelocity={smoothVelocity}
              onSelectPhoto={openLightbox}
              onDragStateChange={setIsScrubbing}
            />
          </div>
        )}
      </div>

      {/* Sleek Interactive Drag Prompt Pill */}
      <RevealBlock delay={0.16} className="relative z-10 mt-8 flex justify-center px-6">
        <div
          className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-xs font-medium tracking-[0.02em] transition-colors duration-300 sm:text-[0.8125rem] ${
            isScrubbing
              ? "border-[#FFBC7D]/60 bg-[#301A50] text-[#EFE9DF]"
              : "border-[rgba(255,188,125,0.2)] bg-[#220C32] text-[#D8CEE6]"
          }`}
        >
          <MoveHorizontal
            className="h-3.5 w-3.5 text-[#FFBC7D]"
            strokeWidth={1.75}
          />
          <span>Drag ribbons · Click any moment to expand</span>
        </div>
      </RevealBlock>

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Workshop photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_EXPO }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#10031D]/95 p-4 sm:p-8"
          >
            {/* Top Bar: Counter & Close */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-8"
            >
              <span className="font-sans text-sm font-medium text-[#D8CEE6] tabular-nums">
                {lightboxIndex + 1} / {MEDIA_MOSAIC_PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </div>

            {/* Previous Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={1.75} />
            </button>

            {/* Next Button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 z-20 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:right-6"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={1.75} />
            </button>

            {/* Active Photo Frame */}
            <motion.figure
              key={activePhoto.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.28, ease: EASE_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="relative z-10 flex max-h-[84vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[72vh] w-auto max-w-full rounded-2xl border border-[#FFBC7D]/25 object-contain"
              />
              <figcaption className="mt-4 flex flex-col items-center gap-1 text-center">
                <span className="font-serif text-xl font-medium text-[#FFBC7D]">
                  {activePhoto.event}
                </span>
                <span className="max-w-xl text-sm text-[#D8CEE6]">
                  {activePhoto.alt}
                </span>
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
