"use client";

import React, { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Award } from "lucide-react";
import type { CredentialItem } from "@/data/about";
import { RevealBlock } from "@/components/MotionPrimitives";

export interface CredentialsLedgerProps {
  credentials: CredentialItem[];
}

export function CredentialsLedger({ credentials }: CredentialsLedgerProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(50);
  const rawY = useMotionValue(50);
  const smoothX = useSpring(rawX, { stiffness: 220, damping: 28 });
  const smoothY = useSpring(rawY, { stiffness: 220, damping: 28 });

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}% ${smoothY}%, rgba(255, 188, 125, 0.11), rgba(133, 61, 230, 0.06) 42%, transparent 72%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    rawX.set(((e.clientX - rect.left) / rect.width) * 100);
    rawY.set(((e.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <div
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setHovered(false)}
      className="relative mt-14 border-y border-white/12"
    >
      {/* Pointer-following subtle gold & amethyst ledger luminescence */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="relative z-10 divide-y divide-white/12">
        {credentials.map((item, idx) => (
          <RevealBlock key={item.label} delay={Math.min(idx * 0.05, 0.25)}>
            <div className="group relative grid grid-cols-1 gap-3 py-7 transition-colors duration-300 hover:bg-white/[0.025] md:grid-cols-12 md:gap-8 md:px-4">
              {/* Hairline top illumination bar on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D]/60 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="flex items-start gap-3.5 md:col-span-5">
                <Award
                  className="mt-1 h-5 w-5 shrink-0 text-[#FFBC7D]/85 transition-all duration-300 group-hover:scale-110 group-hover:text-[#FFBC7D]"
                  strokeWidth={1.5}
                />
                <h3 className="tabular-nums font-serif text-2xl font-medium text-white transition-colors duration-300 group-hover:text-[#FFBC7D]">
                  {item.label}
                </h3>
              </div>

              <p className="tabular-nums max-w-[66ch] text-base leading-relaxed text-[#D8CEE6] transition-colors duration-300 group-hover:text-white md:col-span-7">
                {item.detail}
              </p>
            </div>
          </RevealBlock>
        ))}
      </div>
    </div>
  );
}
