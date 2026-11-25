"use client";

import React from "react";
import { Play } from "lucide-react";

export interface YouTubeVideoFrameProps {
  /** YouTube video ID (e.g. "J_iTXrMGmO0") */
  youtubeId: string;
  /** Accessible title for the iframe and optional caption */
  title: string;
  /** Optional caption shown beneath the frame */
  caption?: string;
  /** Surface context for border/caption contrast */
  variant?: "dark" | "light";
  /** Additional wrapper classes */
  className?: string;
}

export function YouTubeVideoFrame({
  youtubeId,
  title,
  caption,
  variant = "dark",
  className = "",
}: YouTubeVideoFrameProps) {
  const isDark = variant === "dark";

  return (
    <figure className={`group w-full ${className}`}>
      <div
        className={`relative aspect-video w-full overflow-hidden rounded-[22px] bg-[#120420] transition-all duration-500 ${
          isDark
            ? "border border-white/12 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] group-hover:border-[#FFBC7D]/45 group-hover:shadow-[0_26px_64px_-24px_rgba(255,188,125,0.22)]"
            : "border border-[#18052B]/14 shadow-[0_20px_48px_-28px_rgba(24,5,43,0.35)] group-hover:border-[#853DE6]/40 group-hover:shadow-[0_24px_56px_-24px_rgba(48,26,80,0.3)]"
        }`}
      >
        {/* Subtle editorial specular top hairline rim */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-10 top-0 z-10 h-px transition-opacity duration-500 ${
            isDark
              ? "bg-gradient-to-r from-transparent via-[#FFBC7D]/70 to-transparent opacity-45 group-hover:opacity-100"
              : "bg-gradient-to-r from-transparent via-[#FFBC7D]/80 to-transparent opacity-30 group-hover:opacity-90"
          }`}
        />

        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?rel=0&modestbranding=1`}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>

      {caption && (
        <figcaption
          className={`mt-3.5 flex items-center gap-2 text-sm leading-relaxed transition-colors duration-300 ${
            isDark
              ? "text-[#D8CEE6] group-hover:text-white"
              : "text-[#4A3D5C] group-hover:text-[#18052B]"
          }`}
        >
          <Play
            className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
              isDark ? "text-[#FFBC7D]" : "text-[#68587D] group-hover:text-[#301A50]"
            }`}
            strokeWidth={1.75}
          />
          <span>{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
