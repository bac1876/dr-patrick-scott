"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowRight, Play } from "lucide-react";
import { TESTIMONIAL_VIDEOS, WRITTEN_TESTIMONIALS } from "@/data/media";
import { TOTAL_ARCHIVE_PHOTOS } from "@/data/galleries";
import { EASE_EXPO, RevealBlock, SplitWordReveal } from "@/components/MotionPrimitives";

const FEATURED_SPEAKER_IDS = [
  "video-gayla",
  "video-anthony",
  "video-jocelyn",
  "video-david",
];

const CURATED_QUOTE_IDS = [
  "testimonial-jen",
  "testimonial-josh",
  "testimonial-jocelyn",
];

export function TestimonialsPreviewSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const featuredVideos = TESTIMONIAL_VIDEOS.filter((video) =>
    FEATURED_SPEAKER_IDS.includes(video.id)
  );
  const curatedQuotes = WRITTEN_TESTIMONIALS.filter((item) =>
    CURATED_QUOTE_IDS.includes(item.id)
  );

  const [activeVideo, setActiveVideo] = useState(
    featuredVideos[0] ?? TESTIMONIAL_VIDEOS[0]
  );
  const [isPlaying, setIsPlaying] = useState(false);

  // Smooth 3D hover elevation on the video theater stage (relaxes flat while playing)
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawLiftY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 24, mass: 0.65 });
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 24, mass: 0.65 });
  const liftY = useSpring(rawLiftY, { stiffness: 240, damping: 26 });

  const resetStageTilt = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawLiftY.set(0);
  };

  const handleStageMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isPlaying || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 7);
    rawRotateX.set((0.5 - py) * 6);
    rawLiftY.set(-4);
  };

  const handleSelectVideo = (video: (typeof TESTIMONIAL_VIDEOS)[number]) => {
    setActiveVideo(video);
    setIsPlaying(true);
    resetStageTilt();
  };

  const handleStartPlayback = () => {
    setIsPlaying(true);
    resetStageTilt();
  };

  return (
    <section className="relative overflow-hidden bg-[#220C32] py-24 text-white sm:py-32 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        {/* Header & Archive Links */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitWordReveal
              text="Voices of Transformation"
              as="h2"
              className="font-serif text-4xl font-medium leading-[1.1] tracking-[-0.015em] text-white sm:text-5xl lg:text-[3.5rem]"
            />
            <RevealBlock delay={0.12} className="mt-4">
              <p className="font-sans text-base leading-relaxed text-[#D8CEE6] sm:text-lg">
                Candid reflections from students, executives, and practitioners who have walked
                this path with Dr. Patrick Scott.
              </p>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.18} className="flex flex-wrap items-center gap-6 text-sm font-medium">
            <Link
              href="/testimonials"
              className="group inline-flex items-center gap-2 text-[#FFBC7D] transition-colors hover:text-white"
            >
              <span className="tabular-nums">
                Watch All {TESTIMONIAL_VIDEOS.length} Videos
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/media"
              className="group inline-flex items-center gap-2 text-[#D8CEE6] transition-colors hover:text-[#FFBC7D]"
            >
              <span className="tabular-nums">
                Explore {TOTAL_ARCHIVE_PHOTOS} Event Photos
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </Link>
          </RevealBlock>
        </div>

        {/* Asymmetric Split: 3D-Elevated Video Theater (7 cols) + 3 Curated Written Stories (5 cols) */}
        <div className="mt-14 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Interactive Video Theater */}
          <RevealBlock className="lg:col-span-7">
            <div
              ref={stageRef}
              onMouseMove={handleStageMove}
              onMouseLeave={resetStageTilt}
              style={{ perspective: 1200 }}
            >
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        y: liftY,
                        transformStyle: "preserve-3d",
                      }
                }
                className="overflow-hidden rounded-[24px] border border-white/14 bg-[#18052B] transition-colors duration-300 hover:border-[#FFBC7D]/45"
              >
                <div className="relative aspect-video w-full bg-[#18052B]">
                  {isPlaying ? (
                    <iframe
                      key={activeVideo.youtubeId}
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={handleStartPlayback}
                      aria-label={`Play testimonial video: ${activeVideo.title}`}
                      className="group relative flex h-full w-full items-center justify-center overflow-hidden text-left"
                    >
                      <img
                        src={`https://i.ytimg.com/vi/${activeVideo.youtubeId}/hqdefault.jpg`}
                        alt={activeVideo.title}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div
                        className="absolute inset-0 bg-gradient-to-t from-[#18052B]/90 via-[#18052B]/32 to-transparent"
                        aria-hidden="true"
                      />
                      <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-[#F8F7FA] text-[#18052B] ring-4 ring-[#FFBC7D]/25 transition-all duration-300 group-hover:scale-105 group-hover:bg-[#FFBC7D] group-hover:ring-[#FFBC7D]/55 sm:h-20 sm:w-20">
                        <Play
                          className="h-6 w-6 translate-x-[2px] fill-current sm:h-7 sm:w-7"
                          strokeWidth={1.5}
                        />
                      </span>
                      <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-4 p-6">
                        <p className="font-serif text-xl font-medium text-white sm:text-2xl">
                          {activeVideo.title}
                        </p>
                        {activeVideo.duration && (
                          <span className="rounded-full border border-white/25 bg-[#18052B]/85 px-3 py-1 text-xs font-medium text-[#FFBC7D] tabular-nums">
                            {activeVideo.duration}
                          </span>
                        )}
                      </div>
                    </button>
                  )}
                </div>

                {/* Quick Speaker Selector Strip with spring layoutId gold active indicator */}
                <div className="grid grid-cols-2 divide-x divide-y divide-white/10 border-t border-white/10 sm:grid-cols-4 sm:divide-y-0">
                  {featuredVideos.map((video) => {
                    const isActive = video.id === activeVideo.id;
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => handleSelectVideo(video)}
                        aria-pressed={isActive}
                        className={`relative px-4 py-4 text-left transition-colors ${
                          isActive
                            ? "bg-[#301A50]/85 text-[#FFBC7D]"
                            : "bg-[#18052B] text-[#D8CEE6] hover:bg-[#220C32] hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="testimonial-active-bar"
                            transition={
                              prefersReducedMotion
                                ? { duration: 0 }
                                : {
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }
                            }
                            className="absolute inset-x-0 top-0 h-[2px] bg-[#FFBC7D]"
                            aria-hidden="true"
                          />
                        )}
                        <span className="block truncate text-sm font-semibold">
                          {video.speaker ?? video.title}
                        </span>
                        <span className="mt-0.5 block truncate text-xs text-[#B5A6CA] tabular-nums">
                          {video.duration ? `Video · ${video.duration}` : "Client Story"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>
          </RevealBlock>

          {/* 3 Curated Editorial Pull-Quotes with Refined Framing */}
          <div className="lg:col-span-5">
            <div className="divide-y divide-[#68587D]/35 border-y border-[#68587D]/35">
              {curatedQuotes.map((testimonial, index) => (
                <RevealBlock key={testimonial.id} delay={0.1 * index}>
                  <motion.figure
                    whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                    transition={{ duration: 0.35, ease: EASE_EXPO }}
                    className="group relative py-7 first:pt-6 last:pb-6"
                  >
                    <span
                      aria-hidden="true"
                      className="mb-1.5 block font-serif text-3xl leading-none text-[#FFBC7D]/65 transition-colors duration-300 group-hover:text-[#FFBC7D]"
                    >
                      &ldquo;
                    </span>
                    <blockquote className="font-serif text-xl italic leading-[1.48] text-white/95 sm:text-[1.32rem]">
                      {testimonial.quote}&rdquo;
                    </blockquote>
                    <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm">
                      <span className="font-semibold text-[#FFBC7D]">
                        {testimonial.author}
                      </span>
                      <span className="text-xs text-[#B5A6CA] transition-colors duration-300 group-hover:text-[#D8CEE6]">
                        {testimonial.program}
                      </span>
                    </figcaption>
                  </motion.figure>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
