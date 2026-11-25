"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_EXPO, useReliableReveal } from "@/components/MotionPrimitives";
import CountUp from "@/components/reactbits/CountUp";

interface AuthorityColumn {
  id: string;
  target: number;
  suffix?: string;
  suffixSuperscript?: boolean;
  descriptor: React.ReactNode;
}

const AUTHORITY_COLUMNS: AuthorityColumn[] = [
  {
    id: "years-guiding",
    target: 35,
    suffix: "+",
    descriptor: "Years guiding Fortune 50 leaders, entrepreneurs & seekers",
  },
  {
    id: "clinical-licensures",
    target: 11,
    descriptor: "Clinical licensures, board certifications & doctoral credentials",
  },
  {
    id: "huna-lineage",
    target: 28,
    suffix: "th",
    suffixSuperscript: true,
    descriptor: (
      <>
        Generation lineage Kumu in Ancient Hawaiian Huna (
        <em className="font-serif text-[1.06em] italic text-[#EFE9DF]">
          Ho&apos;omana
        </em>
        )
      </>
    ),
  },
  {
    id: "eastern-mastery",
    target: 50,
    suffix: "+",
    descriptor: "Years immersed in Eastern philosophy, Buddhism & energy mastery",
  },
];

function CountUpFigure({
  target,
  suffix,
  suffixSuperscript,
  revealed,
  delay,
}: {
  target: number;
  suffix?: string;
  suffixSuperscript?: boolean;
  revealed: boolean;
  delay: number;
}) {
  return (
    <span className="inline-flex items-center tabular-nums">
      <CountUp
        to={target}
        from={0}
        mode="roll"
        easing="expo"
        duration={1.55}
        delay={delay}
        startWhen={revealed}
        trigger="load"
        replayOnHover
        className="text-[#EFE9DF] transition-colors duration-300 group-hover:text-white"
      />
      {suffix && (
        <span
          className={
            suffixSuperscript
              ? "ml-0.5 font-serif text-[0.52em] italic leading-none text-[#FFBC7D] -translate-y-[0.34em]"
              : "ml-0.5 font-serif text-[0.8em] font-normal leading-none text-[#FFBC7D]"
          }
        >
          {suffix}
        </span>
      )}
    </span>
  );
}

const COLUMN_DIVIDER_CLASSES = [
  "border-b border-[rgba(255,188,125,0.16)] sm:border-r lg:border-b-0",
  "border-b border-[rgba(255,188,125,0.16)] lg:border-b-0 lg:border-r",
  "border-b border-[rgba(255,188,125,0.16)] sm:border-b-0 sm:border-r",
  "",
] as const;

export function AuthorityRibbon() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const sectionRef = useRef<HTMLElement | null>(null);
  const revealed = useReliableReveal(sectionRef, false);

  return (
    <section
      ref={sectionRef}
      aria-label="Dr. Patrick Scott credentials and lineage"
      className="relative overflow-hidden border-y border-[rgba(255,188,125,0.16)] text-white"
      style={{
        background:
          "linear-gradient(180deg, #140424 0%, #160428 54%, #18052B 100%)",
      }}
    >
      {/* Subtle obsidian-gold ambient wash for architectural depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 90% at 50% 0%, rgba(255, 188, 125, 0.065) 0%, rgba(114, 68, 194, 0.08) 42%, transparent 76%)",
        }}
      />

      {/* Luminous center hairline highlight along the upper threshold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent 6%, rgba(255, 188, 125, 0.34) 50%, transparent 94%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {AUTHORITY_COLUMNS.map((item, index) => {
            const dividerClass = COLUMN_DIVIDER_CLASSES[index] ?? "";

            return (
              <motion.div
                key={item.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 18 }
                }
                animate={
                  prefersReducedMotion || revealed
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 18 }
                }
                transition={{
                  duration: 0.78,
                  delay: index * 0.08,
                  ease: EASE_EXPO,
                }}
                className={`group relative flex flex-col justify-between py-9 transition-colors duration-500 hover:bg-[#FFBC7D]/[0.025] sm:px-7 sm:py-11 lg:px-8 lg:py-14 ${
                  index === 0
                    ? "sm:pl-0 lg:pl-0"
                    : index === 1
                      ? "sm:pr-0 lg:pr-8"
                      : index === 2
                        ? "sm:pl-0 lg:pl-8"
                        : "sm:pr-0 lg:pr-0"
                } ${dividerClass}`}
              >
                {/* Delicate top gold reveal line on column hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-center scale-x-0 bg-[#FFBC7D]/65 transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <dt className="font-serif text-[clamp(2.5rem,4.5vw,4rem)] font-normal leading-[0.98] tracking-[-0.02em] tabular-nums">
                  <CountUpFigure
                    target={item.target}
                    suffix={item.suffix}
                    suffixSuperscript={item.suffixSuperscript}
                    revealed={revealed}
                    delay={index * 0.08}
                  />
                </dt>

                <dd className="mt-4 max-w-[27ch] font-sans text-sm leading-[1.6] text-[#D8CEE6] transition-colors duration-300 group-hover:text-[#EFE9DF] sm:text-[0.9375rem]">
                  {item.descriptor}
                </dd>
              </motion.div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}
