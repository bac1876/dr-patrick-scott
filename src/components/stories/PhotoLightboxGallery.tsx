"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Maximize2,
  X,
} from "lucide-react";
import { EASE_EXPO } from "@/components/MotionPrimitives";

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface PhotoLightboxGalleryProps {
  photos: GalleryPhotoItem[];
  /** Surface theme where the grid is rendered */
  theme?: "dark" | "light";
  /** Accessible label describing this photo grid */
  ariaLabel?: string;
}

interface PhotoTileProps {
  photo: GalleryPhotoItem;
  index: number;
  theme: "dark" | "light";
  onOpen: (index: number) => void;
}

function PhotoTile({ photo, index, theme, onOpen }: PhotoTileProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [photo.src]);

  const isDark = theme === "dark";

  return (
    <div className="mb-5 break-inside-avoid">
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`View photo ${index + 1}: ${photo.alt}`}
        className={`group relative block w-full overflow-hidden rounded-2xl text-left transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] hover:-translate-y-1 focus-visible:outline-none ${
          isDark
            ? "border border-white/10 bg-[#220C32] hover:border-[#FFBC7D]/45 hover:shadow-[0_18px_36px_-14px_rgba(12,2,24,0.75),0_0_24px_rgba(255,188,125,0.16)]"
            : "border border-[#18052B]/10 bg-[#E6ECF0] hover:border-[#FFBC7D]/65 hover:shadow-[0_18px_36px_-14px_rgba(24,5,43,0.22),0_0_20px_rgba(255,188,125,0.18)]"
        }`}
      >
        {!failed ? (
          <div className="relative w-full overflow-hidden">
            {!loaded && (
              <div
                aria-hidden="true"
                className={`aspect-[4/3] w-full ${
                  isDark ? "bg-[#220C32]" : "bg-[#E6ECF0]"
                }`}
              />
            )}
            <img
              ref={imgRef}
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => {
                setFailed(true);
                setLoaded(true);
              }}
              className={`block h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
                loaded ? "opacity-100" : "absolute inset-0 opacity-0"
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18052B]/85 via-[#18052B]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1.5 items-end justify-between gap-3 p-4 opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <span className="line-clamp-1 text-xs font-medium text-white">
                {photo.caption || photo.alt}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FFBC7D]/45 bg-[#18052B]/90 text-[#FFBC7D] transition-transform duration-300 group-hover:scale-105">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              </span>
            </div>
          </div>
        ) : (
          <div
            className={`flex aspect-[4/3] w-full flex-col items-center justify-center gap-2.5 p-6 text-center ${
              isDark ? "text-[#B5A6CA]" : "text-[#68587D]"
            }`}
          >
            <ImageOff className="h-6 w-6 opacity-70" strokeWidth={1.5} />
            <span className="text-xs font-medium">
              Archive photograph #{index + 1}
            </span>
          </div>
        )}
      </button>
    </div>
  );
}

export function PhotoLightboxGallery({
  photos,
  theme = "dark",
  ariaLabel = "Photo gallery",
}: PhotoLightboxGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<number>(0);
  const [modalImgError, setModalImgError] = useState(false);

  const total = photos.length;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const isOpen = activeIndex !== null;

  const openAt = useCallback((index: number) => {
    setModalImgError(false);
    setDirection(0);
    setActiveIndex(index);
  }, []);

  const close = useCallback(() => {
    setActiveIndex(null);
    setModalImgError(false);
  }, []);

  const goPrev = useCallback(() => {
    setModalImgError(false);
    setDirection(-1);
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + total) % total
    );
  }, [total]);

  const goNext = useCallback(() => {
    setModalImgError(false);
    setDirection(1);
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % total));
  }, [total]);

  // Pause Lenis smooth scrolling & body overflow while lightbox is open
  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__lenis?.stop();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.__lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, close, goPrev, goNext]);

  const slideOffset = prefersReducedMotion ? 0 : direction * 28;

  return (
    <>
      <div
        role="region"
        aria-label={ariaLabel}
        className="columns-1 gap-5 sm:columns-2 lg:columns-3"
      >
        {photos.map((photo, index) => (
          <PhotoTile
            key={photo.id}
            photo={photo}
            index={index}
            theme={theme}
            onOpen={openAt}
          />
        ))}
      </div>

      {/* Fullscreen Keyboard-Accessible Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph ${activeIndex + 1} of ${total}`}
            data-lenis-prevent
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.26, ease: EASE_EXPO }}
            className="fixed inset-0 z-[100] flex flex-col bg-[#18052B]/94 backdrop-blur-md"
            onClick={close}
          >
            {/* Top Bar */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="tabular-nums shrink-0 rounded-full border border-[#FFBC7D]/40 bg-[#220C32] px-3.5 py-1 text-xs font-semibold tracking-[0.04em] text-[#FFBC7D]">
                  {activeIndex + 1} / {total}
                </span>
                <p className="truncate text-sm text-[#D8CEE6]">
                  {activePhoto.caption || activePhoto.alt}
                </p>
              </div>

              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <X className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </motion.div>

            {/* Stage */}
            <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-6 sm:px-16">
              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#220C32]/90 text-white transition-all duration-300 hover:scale-105 hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:left-6 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
                </button>
              )}

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePhoto.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, x: slideOffset, scale: 0.975 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -slideOffset, scale: 0.98 }
                  }
                  transition={{ duration: 0.28, ease: EASE_EXPO }}
                  onClick={(e) => e.stopPropagation()}
                  className="flex max-h-[76vh] max-w-5xl flex-col items-center justify-center"
                >
                  {!modalImgError ? (
                    <img
                      src={activePhoto.src}
                      alt={activePhoto.alt}
                      onError={() => setModalImgError(true)}
                      className="max-h-[74vh] w-auto max-w-full rounded-xl border border-white/15 object-contain shadow-[0_24px_60px_-16px_rgba(10,2,20,0.85)]"
                    />
                  ) : (
                    <div className="flex h-64 w-80 flex-col items-center justify-center gap-3 rounded-2xl border border-white/12 bg-[#220C32] p-8 text-center text-[#D8CEE6]">
                      <ImageOff
                        className="h-8 w-8 text-[#FFBC7D]"
                        strokeWidth={1.5}
                      />
                      <p className="text-sm">
                        This archive photograph could not be loaded right now.
                      </p>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {total > 1 && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next photograph"
                  className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#220C32]/90 text-white transition-all duration-300 hover:scale-105 hover:border-[#FFBC7D] hover:text-[#FFBC7D] sm:right-6 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
                </button>
              )}
            </div>

            {/* Bottom Caption Bar */}
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: EASE_EXPO }}
              className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-5 py-3.5 text-xs text-[#B5A6CA] sm:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="max-w-2xl">{activePhoto.alt}</span>
              <span className="hidden sm:inline">
                Use Left / Right arrows to browse · Esc to close
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
