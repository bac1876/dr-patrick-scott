"use client";

import React from "react";
import { Check } from "lucide-react";

export interface MasterClassTopicsGridProps {
  topics: readonly string[];
}

export function MasterClassTopicsGrid({ topics }: MasterClassTopicsGridProps) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {topics.map((topic) => (
        <li
          key={topic}
          className="group relative overflow-hidden rounded-2xl border border-[#18052B]/12 bg-white px-5 py-4 text-sm leading-relaxed text-[#4A3D5C] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#FFBC7D]/80 hover:text-[#18052B] hover:shadow-[0_16px_36px_-24px_rgba(24,5,43,0.28)] sm:text-base"
        >
          {/* Warm 1px gold hairline illumination on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#FFBC7D] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          />

          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#18052B]/12 bg-[#F8F7FA] text-[#301A50] transition-colors duration-300 group-hover:border-[#FFBC7D]/80 group-hover:bg-[#18052B] group-hover:text-[#FFBC7D]">
              <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
            <span>{topic}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}
