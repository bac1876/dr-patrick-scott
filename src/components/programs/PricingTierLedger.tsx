"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { PricingTier } from "@/data/programs";
import { RevealBlock } from "@/components/MotionPrimitives";
import { TiltSurface } from "@/components/SubpagePrimitives";
import StarBorder from "@/components/reactbits/StarBorder";

export interface PricingTierLedgerProps {
  tiers: readonly PricingTier[];
  disclaimer?: string;
  variant?: "light" | "dark";
  className?: string;
}

export function PricingTierLedger({
  tiers,
  disclaimer,
  variant = "light",
  className = "",
}: PricingTierLedgerProps) {
  const isDark = variant === "dark";
  const gridCols =
    tiers.length === 2
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 lg:grid-cols-3";

  return (
    <div className={className}>
      <div className={`grid gap-6 lg:gap-8 ${gridCols}`}>
        {tiers.map((tier, index) => {
          const isHighlighted = Boolean(tier.badge);

          const surfaceClasses = isDark
            ? isHighlighted
              ? "bg-[#2C164A] text-white border border-[#FFBC7D]/55 shadow-[0_24px_56px_-26px_rgba(255,188,125,0.28)]"
              : "bg-[#220C32] text-white border border-white/12 hover:border-white/24"
            : isHighlighted
              ? "bg-[#18052B] text-white border border-[#FFBC7D]/45 shadow-[0_26px_60px_-28px_rgba(24,5,43,0.55)]"
              : "bg-white text-[#18052B] border border-[#18052B]/12 hover:border-[#18052B]/26 shadow-[0_14px_34px_-24px_rgba(24,5,43,0.18)]";

          const secondaryInk =
            isDark || isHighlighted ? "text-[#D8CEE6]" : "text-[#4A3D5C]";
          const mutedInk =
            isDark || isHighlighted ? "text-[#B5A6CA]" : "text-[#68587D]";
          const dividerColor =
            isDark || isHighlighted
              ? "border-white/12"
              : "border-[#18052B]/10";

          const glowColor = isHighlighted
            ? "rgba(255, 188, 125, 0.24)"
            : isDark
              ? "rgba(255, 188, 125, 0.14)"
              : "rgba(133, 61, 230, 0.09)";

          return (
            <RevealBlock
              key={tier.id}
              delay={index * 0.08}
              className="flex h-full"
            >
              <TiltSurface
                maxTilt={3.5}
                lift={5}
                glowColor={glowColor}
                className="w-full rounded-[24px]"
              >
                <div
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[24px] p-8 transition-colors duration-300 sm:p-10 ${surfaceClasses}`}
                >
                  {/* Luminous gold top specular rim on recommended/featured tiers */}
                  {isHighlighted && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D]/90 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full opacity-25 blur-3xl"
                        style={{
                          background:
                            "radial-gradient(circle, #FFBC7D 0%, transparent 70%)",
                        }}
                      />
                    </>
                  )}

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="font-serif text-2xl font-medium leading-tight sm:text-[1.75rem]">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.02em] ${
                            isDark || isHighlighted
                              ? "bg-[#FFBC7D] text-[#18052B]"
                              : "bg-[#301A50] text-white"
                          }`}
                        >
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <div className={`mt-7 border-t pt-7 ${dividerColor}`}>
                      <p className="font-display text-4xl font-normal tracking-[0.01em] tabular-nums sm:text-5xl">
                        {tier.price}
                      </p>
                      <p
                        className={`mt-2.5 text-sm leading-relaxed tabular-nums ${mutedInk}`}
                      >
                        {tier.billingNote}
                      </p>
                    </div>

                    {tier.description && (
                      <p
                        className={`mt-6 text-base leading-[1.7] ${secondaryInk}`}
                      >
                        {tier.description}
                      </p>
                    )}
                  </div>

                  <div className="relative z-10 mt-9 pt-2">
                    {isHighlighted ? (
                      <StarBorder
                        as="a"
                        href={tier.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="#FFBC7D"
                        trailColor="#9D6BFF"
                        duration={5.2}
                        thickness={1.25}
                        radius={999}
                        hover="lap"
                        sparkle
                        backgroundColor="#FFFFFF"
                        textColor="#18052B"
                        borderColor="rgba(255, 188, 125, 0.48)"
                        className="group flex w-full items-center justify-between gap-3 !py-3 !pl-6 !pr-2.5 text-sm font-semibold transition-colors duration-300 hover:bg-[#FFBC7D] sm:text-base"
                      >
                        <span>{tier.ctaLabel}</span>
                        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#18052B] text-[#FFBC7D] transition-colors duration-300">
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                            strokeWidth={1.75}
                          />
                          <ArrowUpRight
                            aria-hidden="true"
                            className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                            strokeWidth={1.75}
                          />
                        </span>
                      </StarBorder>
                    ) : (
                      <a
                        href={tier.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex w-full items-center justify-between gap-3 rounded-full py-3 pl-6 pr-2.5 text-sm font-semibold transition-all duration-300 sm:text-base ${
                          isDark
                            ? "bg-white text-[#18052B] hover:bg-[#FFBC7D]"
                            : "bg-[#18052B] text-white hover:bg-[#301A50]"
                        }`}
                      >
                        <span>{tier.ctaLabel}</span>
                        <span
                          className={`relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-300 ${
                            isDark
                              ? "bg-[#18052B] text-[#FFBC7D]"
                              : "bg-white/12 text-[#FFBC7D] group-hover:bg-[#FFBC7D] group-hover:text-[#18052B]"
                          }`}
                        >
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-5 group-hover:-translate-y-5"
                            strokeWidth={1.75}
                          />
                          <ArrowUpRight
                            aria-hidden="true"
                            className="absolute h-4 w-4 -translate-x-5 translate-y-5 transition-transform duration-300 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-x-0 group-hover:translate-y-0"
                            strokeWidth={1.75}
                          />
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </TiltSurface>
            </RevealBlock>
          );
        })}
      </div>

      {disclaimer && (
        <p
          className={`mt-6 text-center text-sm leading-relaxed ${
            isDark ? "text-[#B5A6CA]" : "text-[#68587D]"
          }`}
        >
          {disclaimer}
        </p>
      )}
    </div>
  );
}
