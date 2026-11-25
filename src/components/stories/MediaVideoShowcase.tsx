"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Play } from "lucide-react";
import type { VideoEmbed } from "@/data/media";
import { EASE_EXPO } from "@/components/MotionPrimitives";
import { TiltSurface } from "@/components/SubpagePrimitives";

export interface MediaVideoShowcaseProps {
  videos: VideoEmbed[];
}

function getEmbedSrc(video: VideoEmbed): string {
  const params = new URLSearchParams({
    rel: "0",
    modestbranding: "1",
  });
  if (video.playlistId) {
    params.set("list", video.playlistId);
  }
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params.toString()}`;
}

export function MediaVideoShowcase({ videos }: MediaVideoShowcaseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isTheaterActive, setIsTheaterActive] = useState(false);
  const activeVideo = videos[selectedIndex] ?? videos[0];

  if (!activeVideo) return null;

  return (
    <div className="space-y-7">
      {/* Main 16:9 Theater wrapped in subtle TiltSurface that flattens when engaged */}
      <div
        className="relative"
        onFocusCapture={() => setIsTheaterActive(true)}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
            setIsTheaterActive(false);
          }
        }}
        onPointerLeave={() => setIsTheaterActive(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -bottom-6 top-8 rounded-[32px] bg-[radial-gradient(ellipse_at_center,rgba(255,188,125,0.16)_0%,rgba(133,61,230,0.12)_48%,transparent_76%)] blur-2xl"
        />

        <TiltSurface
          maxTilt={isTheaterActive ? 0 : 2.4}
          lift={isTheaterActive ? 0 : 2}
          glowColor="rgba(255, 188, 125, 0.14)"
          className="rounded-[24px]"
        >
          <div className="relative overflow-hidden rounded-[24px] border border-white/15 bg-[#18052B] transition-colors duration-500 hover:border-[#FFBC7D]/40">
            <div
              onPointerEnter={() => setIsTheaterActive(true)}
              onPointerDown={() => setIsTheaterActive(true)}
              className="relative aspect-video w-full bg-[#18052B]"
            >
              <iframe
                key={activeVideo.id}
                src={getEmbedSrc(activeVideo)}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:px-8">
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
                    {activeVideo.description && (
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#D8CEE6]">
                        {activeVideo.description}
                      </p>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
              <span className="tabular-nums shrink-0 rounded-full border border-white/12 bg-[#220C32] px-3.5 py-1.5 text-xs font-medium text-[#FFBC7D]">
                Video {selectedIndex + 1} of {videos.length}
              </span>
            </div>
          </div>
        </TiltSurface>
      </div>

      {/* Selector Tabs with Sliding Spring Indicator */}
      <div
        role="tablist"
        aria-label="Featured video playlist"
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {videos.map((video, index) => {
          const isActive = index === selectedIndex;
          return (
            <button
              key={video.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedIndex(index);
                setIsTheaterActive(false);
              }}
              className={`group relative flex items-center gap-3.5 rounded-2xl p-3.5 text-left transition-colors focus-visible:outline-none ${
                isActive
                  ? "text-white"
                  : "border border-white/10 bg-[#18052B] text-[#D8CEE6] hover:border-[#FFBC7D]/35 hover:bg-[#301A50]/55"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="media-video-pill"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.15 }
                      : { type: "spring", stiffness: 360, damping: 32 }
                  }
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-2xl border border-[#FFBC7D]/60 bg-[#301A50] shadow-[0_0_24px_rgba(255,188,125,0.14)]"
                />
              )}

              <span
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-[#FFBC7D] text-[#18052B]"
                    : "bg-[#220C32] text-[#FFBC7D] group-hover:bg-[#FFBC7D]/20"
                }`}
              >
                <Play className="ml-0.5 h-4 w-4" strokeWidth={1.75} />
              </span>
              <span className="relative z-10 min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-white">
                  {video.title}
                </span>
                <span
                  className={`mt-0.5 block text-xs capitalize transition-colors ${
                    isActive ? "text-[#FFBC7D]" : "text-[#B5A6CA]"
                  }`}
                >
                  {video.isShort ? "Short Highlight" : video.category}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
