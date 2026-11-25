"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { PrivacySection } from "@/data/privacy";

export interface PrivacyTocProps {
  sections: PrivacySection[];
}

export function PrivacyToc({ sections }: PrivacyTocProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    const elements = sections
      .map((section) => document.getElementById(section.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateFromScroll = () => {
      const offset = 150;
      let current = elements[0].id;

      for (const el of elements) {
        if (el.getBoundingClientRect().top <= offset) {
          current = el.id;
        }
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        current = elements[elements.length - 1].id;
      }

      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-120px 0px -65% 0px",
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateFromScroll);
    };
  }, [sections]);

  const handleJump = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    setActiveId(sectionId);
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (window.__lenis) {
      event.preventDefault();
      window.__lenis.scrollTo(target, { offset: -112 });
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  return (
    <nav aria-label="Privacy policy sections">
      <p className="font-serif text-xl font-medium text-[#18052B]">Contents</p>
      <ul className="mt-4 space-y-1 border-t border-[#18052B]/10 pt-4">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={(e) => handleJump(e, section.id)}
                className={`relative flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm leading-snug transition-colors ${
                  isActive
                    ? "font-medium text-white"
                    : "text-[#4A3D5C] hover:bg-[#F8F7FA] hover:text-[#18052B]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="privacy-toc-active"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.15 }
                        : { type: "spring", stiffness: 360, damping: 32 }
                    }
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border border-[#FFBC7D]/65 bg-[#18052B] shadow-[0_8px_20px_-12px_rgba(24,5,43,0.55)]"
                  />
                )}
                <span
                  aria-hidden="true"
                  className={`relative z-10 h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                    isActive ? "bg-[#FFBC7D]" : "bg-[#68587D]/30"
                  }`}
                />
                <span className="relative z-10">{section.heading}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
