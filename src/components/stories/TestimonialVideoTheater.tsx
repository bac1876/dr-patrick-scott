"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { VideoEmbed } from "@/data/media";
import { EASE_EXPO } from "@/components/MotionPrimitives";

export interface TestimonialVideoTheaterProps {
  videos: VideoEmbed[];
}

export function TestimonialVideoTheater({
  videos,
}: TestimonialVideoTheaterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const hasInteractedRef = useRef(false);

  const activeVideo = videos[activeIndex] ?? videos[0];

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const activeButton = itemRefs.current[activeIndex];
    if (activeButton) {
      activeButton.scrollIntoView({
        block: "nearest",
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeIndex, prefersReducedMotion]);

  if (!activeVideo) return null;

  const selectIndex = (index: number) => {
    hasInteractedRef.current = true;
    setActiveIndex(index);
  };

  const goPrev = () => {
    hasInteractedRef.current = true;
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const goNext = () => {
    hasInteractedRef.current = true;
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const embedSrc = `https://www.youtube-nocookie.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Main 16:9 Video Player with Subtle Ambient Glow */}
      <div className="relative lg:col-span-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-5 -bottom-7 top-10 rounded-[32px] bg-[radial-gradient(ellipse_at_center,rgba(255,188,125,0.18)_0%,rgba(133,61,230,0.14)_48%,transparent_76%)] blur-2xl"
        />

        <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#18052B] shadow-[0_24px_60px_-24px_rgba(12,2,24,0.75)] transition-colors duration-500 hover:border-[#FFBC7D]/35">
          <div className="relative aspect-video w-full bg-[#18052B]">
            <iframe
              key={activeVideo.id}
              src={embedSrc}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full border-0"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-5">
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeVideo.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.24, ease: EASE_EXPO }}
                >
                  <h3 className="font-serif text-2xl font-medium text-white sm:text-3xl">
                    {activeVideo.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#D8CEE6]">
                    {activeVideo.speaker
                      ? `Shared by ${activeVideo.speaker}`
                      : "Client Testimonial"}
                    {activeVideo.duration && (
                      <span className="tabular-nums text-[#FFBC7D]">
                        {" "}
                        · {activeVideo.duration}
                      </span>
                    )}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-2.5">
              <span className="tabular-nums mr-1 text-xs font-medium text-[#B5A6CA]">
                {activeIndex + 1} / {videos.length}
              </span>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous testimonial video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-all duration-300 hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next testimonial video"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#220C32] text-white transition-all duration-300 hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable 9-Video Playlist Rail with Sliding Gold Indicator */}
      <div className="lg:col-span-4">
        <div className="overflow-hidden rounded-[24px] border border-white/12 bg-[#18052B]">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <span className="font-serif text-xl font-medium text-white">
              Video Playlist
            </span>
            <span className="tabular-nums text-xs font-medium text-[#FFBC7D]">
              {videos.length} Stories
            </span>
          </div>

          <div
            role="listbox"
            aria-label="Client testimonial videos"
            data-lenis-prevent
            className="max-h-[452px] divide-y divide-white/8 overflow-y-auto"
          >
            {videos.map((video, index) => {
              const isActive = index === activeIndex;
              const thumbUrl = `https://i.ytimg.com/vi/${video.youtubeId}/mqdefault.jpg`;
              const thumbFailed = failedThumbs[video.id];

              return (
                <button
                  key={video.id}
                  ref={(el) => {
                    itemRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => selectIndex(index)}
                  className={`group relative flex w-full items-center gap-3.5 py-3.5 pl-5 pr-4 text-left transition-colors focus-visible:outline-none ${
                    isActive
                      ? "text-white"
                      : "bg-transparent text-[#D8CEE6] hover:bg-[#220C32]/85"
                  }`}
                >
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="testimonial-rail-bg"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 360, damping: 34 }
                        }
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[#301A50]/90"
                      />
                      <motion.span
                        layoutId="testimonial-rail-active"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-2.5 left-1.5 w-[2.5px] rounded-full bg-[#FFBC7D] shadow-[0_0_12px_rgba(255,188,125,0.8)]"
                      />
                    </>
                  )}

                  <div className="relative z-10 h-14 w-24 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#220C32]">
                    {!thumbFailed ? (
                      <img
                        src={thumbUrl}
                        alt=""
                        loading="lazy"
                        onError={() =>
                          setFailedThumbs((prev) => ({
                            ...prev,
                            [video.id]: true,
                          }))
                        }
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[#B5A6CA]">
                        <Play className="h-4 w-4" strokeWidth={1.75} />
                      </div>
                    )}
                    <span
                      className={`absolute inset-0 flex items-center justify-center transition-colors ${
                        isActive ? "bg-[#18052B]/25" : "bg-[#18052B]/45"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
                          isActive
                            ? "bg-[#FFBC7D] text-[#18052B]"
                            : "bg-[#18052B]/85 text-white"
                        }`}
                      >
                        <Play className="ml-0.5 h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                    </span>
                  </div>

                  <div className="relative z-10 min-w-0 flex-1">
                    <span
                      className={`block truncate text-sm font-medium transition-colors ${
                        isActive
                          ? "text-[#FFBC7D]"
                          : "text-white group-hover:text-[#FFBC7D]"
                      }`}
                    >
                      {video.speaker || video.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-[#D8CEE6]">
                      {video.title}
                    </span>
                    <span className="tabular-nums mt-1 block text-[11px] text-[#B5A6CA]">
                      {video.duration ? video.duration : "Video story"}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
