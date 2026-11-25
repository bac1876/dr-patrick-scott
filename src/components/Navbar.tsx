"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { EASE_EXPO } from "./MotionPrimitives";
import Magnet from "@/components/reactbits/Magnet";
import { BrandSeal } from "@/components/BrandSeal";

export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export const LEARN_LINKS: NavLinkItem[] = [
  {
    label: "Online Programs",
    href: "/online-programs",
    description: "Self-paced trainings & spiritual studies",
  },
  {
    label: "Chakra Clearing Meditation",
    href: "/chakra-clearing-meditation",
    description: "Guided energetic alignment & restoration",
  },
  {
    label: "Ho'o Ku'u",
    href: "/hoo-kuu",
    description: "Release deeply held emotional patterns",
  },
  {
    label: "Huna",
    href: "/huna",
    description: "Ancient Hawaiian philosophy & empowerment",
  },
  {
    label: "STFU!",
    href: "/stfu",
    description: "Quiet the inner critic & Realm Travels",
  },
  {
    label: "Integral Life Master Class",
    href: "/integral-life-master-class",
    description: "Comprehensive mastery immersion",
  },
];

export const MEDIA_LINKS: NavLinkItem[] = [
  {
    label: "Media & Photo Archive",
    href: "/media",
    description: "Videos, event albums & community moments",
  },
  {
    label: "Testimonials",
    href: "/testimonials",
    description: "Client stories & transformation videos",
  },
];

const LIGHT_TOP_ROUTES = new Set<string>(["/privacy-policy"]);

export interface NavbarProps {
  /** Force a solid midnight bar even at scrollY === 0 */
  forceSolid?: boolean;
}

type DropdownKey = "learn" | "media" | null;

function KineticNavLabel({ label }: { label: string }) {
  return (
    <span className="nav-kinetic-mask">
      <span className="nav-kinetic-primary">{label}</span>
      <span aria-hidden="true" className="nav-kinetic-clone">
        {label}
      </span>
    </span>
  );
}

export function Navbar({ forceSolid = false }: NavbarProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });
  const progressScaleX = prefersReducedMotion
    ? scrollYProgress
    : smoothScrollProgress;

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<DropdownKey>(null);

  const navRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedRef = useRef<{ key: DropdownKey; at: number }>({
    key: null,
    at: 0,
  });

  const isSolid = forceSolid || scrolled || LIGHT_TOP_ROUTES.has(pathname);

  // Track scroll position cleanly
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname]);

  // Escape key & outside click handling
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [mobileOpen]);

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenDropdown(null);
    }, 140);
  };

  const openMenu = (key: DropdownKey) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenDropdown((prev) => {
      if (prev !== key) {
        hoverOpenedRef.current = { key, at: Date.now() };
      }
      return key;
    });
  };

  const toggleMenuOnClick = (key: DropdownKey) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    const justHovered =
      hoverOpenedRef.current.key === key &&
      Date.now() - hoverOpenedRef.current.at < 450;
    if (justHovered) {
      hoverOpenedRef.current = { key: null, at: 0 };
      setOpenDropdown(key);
      return;
    }
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const isLearnActive = LEARN_LINKS.some((item) => pathname === item.href);
  const isMediaActive = MEDIA_LINKS.some((item) => pathname === item.href);

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          isSolid
            ? "bg-[#18052B]/95 border-b border-white/10"
            : "bg-gradient-to-b from-[#18052B]/80 via-[#18052B]/35 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-7xl items-center justify-between gap-2 px-5 sm:h-[108px] sm:gap-3 sm:px-8 lg:gap-2 lg:px-5 xl:gap-4 xl:px-12">
          {/* Left: Rotating Circular ILS Seal + Enlarged Dr. Patrick Scott Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 whitespace-nowrap focus-visible:rounded-full sm:gap-3.5 lg:gap-2.5 xl:gap-3.5"
          >
            <span className="sm:hidden">
              <BrandSeal variant="nav-mobile" backdrop glow />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandSeal variant="nav" backdrop glow />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[17px] font-normal tracking-[0.04em] text-white transition-colors group-hover:text-[#FFBC7D] sm:text-[21px] lg:text-[17.5px] xl:text-[24px]">
                Dr. Patrick Scott
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#FFBC7D]/85 lg:tracking-[0.15em] xl:text-[10.5px] xl:tracking-[0.2em]">
                Integral Life Systems
              </span>
            </span>
          </Link>

          {/* Center: Single-Row Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0 xl:gap-1.5 whitespace-nowrap"
          >
            <Link
              href="/"
              className={`group rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:px-3.5 xl:text-sm ${
                pathname === "/"
                  ? "text-[#FFBC7D]"
                  : "text-[#D8CEE6] hover:text-white"
              }`}
            >
              <KineticNavLabel label="Home" />
            </Link>

            <Link
              href="/about"
              className={`group rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:px-3.5 xl:text-sm ${
                pathname === "/about"
                  ? "text-[#FFBC7D]"
                  : "text-[#D8CEE6] hover:text-white"
              }`}
            >
              <KineticNavLabel label="About" />
            </Link>

            {/* Learn With Me Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("learn")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "learn"}
                aria-haspopup="menu"
                onClick={() => toggleMenuOnClick("learn")}
                className={`group inline-flex items-center gap-1 rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:gap-1.5 xl:px-3.5 xl:text-sm ${
                  isLearnActive || openDropdown === "learn"
                    ? "text-[#FFBC7D]"
                    : "text-[#D8CEE6] hover:text-white"
                }`}
              >
                <KineticNavLabel label="Learn With Me" />
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "learn" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <AnimatePresence>
                {openDropdown === "learn" && (
                  <motion.div
                    role="menu"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 6 }
                    }
                    transition={{ duration: 0.22, ease: EASE_EXPO }}
                    className="absolute left-0 top-full pt-2.5 w-80"
                  >
                    <div className="rounded-2xl border border-white/12 bg-[#220C32] p-2">
                      {LEARN_LINKS.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            className={`block rounded-xl px-4 py-2.5 transition-colors whitespace-normal ${
                              active
                                ? "bg-[#301A50] text-[#FFBC7D]"
                                : "text-white hover:bg-[#301A50]/80"
                            }`}
                          >
                            <span className="block text-sm font-medium">
                              {item.label}
                            </span>
                            {item.description && (
                              <span className="mt-0.5 block text-xs text-[#D8CEE6]/80">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/live-events"
              className={`group rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:px-3.5 xl:text-sm ${
                pathname === "/live-events"
                  ? "text-[#FFBC7D]"
                  : "text-[#D8CEE6] hover:text-white"
              }`}
            >
              <KineticNavLabel label="Live Events" />
            </Link>

            {/* Media Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => openMenu("media")}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                aria-expanded={openDropdown === "media"}
                aria-haspopup="menu"
                onClick={() => toggleMenuOnClick("media")}
                className={`group inline-flex items-center gap-1 rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:gap-1.5 xl:px-3.5 xl:text-sm ${
                  isMediaActive || openDropdown === "media"
                    ? "text-[#FFBC7D]"
                    : "text-[#D8CEE6] hover:text-white"
                }`}
              >
                <KineticNavLabel label="Media" />
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    openDropdown === "media" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <AnimatePresence>
                {openDropdown === "media" && (
                  <motion.div
                    role="menu"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 6 }
                    }
                    transition={{ duration: 0.22, ease: EASE_EXPO }}
                    className="absolute left-0 top-full pt-2.5 w-72"
                  >
                    <div className="rounded-2xl border border-white/12 bg-[#220C32] p-2">
                      {MEDIA_LINKS.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            className={`block rounded-xl px-4 py-2.5 transition-colors whitespace-normal ${
                              active
                                ? "bg-[#301A50] text-[#FFBC7D]"
                                : "text-white hover:bg-[#301A50]/80"
                            }`}
                          >
                            <span className="block text-sm font-medium">
                              {item.label}
                            </span>
                            {item.description && (
                              <span className="mt-0.5 block text-xs text-[#D8CEE6]/80">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/work-with-me"
              className={`group rounded-full px-2 py-2 text-[12.5px] font-medium transition-colors whitespace-nowrap xl:px-3.5 xl:text-sm ${
                pathname === "/work-with-me"
                  ? "text-[#FFBC7D]"
                  : "text-[#D8CEE6] hover:text-white"
              }`}
            >
              <KineticNavLabel label="Work With Me" />
            </Link>
          </nav>

          {/* Right: Luxury Pill CTA Button (Contact) + Mobile Menu Trigger */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden lg:inline-block">
              <Magnet
                padding={42}
                magnetStrength={4}
                maxOffset={8}
                scale={1.025}
              >
                <Link
                  href="/contact"
                  className={`group inline-flex items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 xl:gap-2.5 xl:pl-5 xl:text-sm ${
                    pathname === "/contact"
                      ? "bg-[#FFBC7D] text-[#18052B]"
                      : "bg-white text-[#18052B] hover:bg-[#FFBC7D]"
                  }`}
                >
                  <span>Contact</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </Link>
              </Magnet>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#220C32]/80 text-white transition-colors hover:border-[#FFBC7D]/60 hover:text-[#FFBC7D] lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.75} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        {/* Razor-thin 2px luminous Hawaiian-gold scroll-progress hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#FFBC7D] shadow-[0_0_10px_rgba(255,188,125,0.68)]"
        />
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_EXPO }}
            className="fixed inset-0 z-40 overflow-y-auto bg-[#18052B] pt-28 pb-12 px-6 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <nav className="mx-auto flex max-w-lg flex-col divide-y divide-white/10">
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.04, ease: EASE_EXPO }}
                className="py-4"
              >
                <Link
                  href="/"
                  className={`block font-serif text-3xl ${
                    pathname === "/" ? "text-[#FFBC7D]" : "text-white"
                  }`}
                >
                  Home
                </Link>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08, ease: EASE_EXPO }}
                className="py-4"
              >
                <Link
                  href="/about"
                  className={`block font-serif text-3xl ${
                    pathname === "/about" ? "text-[#FFBC7D]" : "text-white"
                  }`}
                >
                  About
                </Link>
              </motion.div>

              {/* Learn With Me Accordion */}
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.12, ease: EASE_EXPO }}
                className="py-4"
              >
                <button
                  type="button"
                  aria-expanded={mobileAccordion === "learn"}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "learn" ? null : "learn"
                    )
                  }
                  className="flex w-full items-center justify-between text-left font-serif text-3xl text-white"
                >
                  <span className={isLearnActive ? "text-[#FFBC7D]" : ""}>
                    Learn With Me
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#D8CEE6] transition-transform duration-200 ${
                      mobileAccordion === "learn" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileAccordion === "learn" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex flex-col gap-2 pl-2">
                        {LEARN_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`py-1.5 text-base ${
                              pathname === item.href
                                ? "text-[#FFBC7D] font-medium"
                                : "text-[#D8CEE6] hover:text-white"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.16, ease: EASE_EXPO }}
                className="py-4"
              >
                <Link
                  href="/live-events"
                  className={`block font-serif text-3xl ${
                    pathname === "/live-events"
                      ? "text-[#FFBC7D]"
                      : "text-white"
                  }`}
                >
                  Live Events
                </Link>
              </motion.div>

              {/* Media Accordion */}
              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.2, ease: EASE_EXPO }}
                className="py-4"
              >
                <button
                  type="button"
                  aria-expanded={mobileAccordion === "media"}
                  onClick={() =>
                    setMobileAccordion((prev) =>
                      prev === "media" ? null : "media"
                    )
                  }
                  className="flex w-full items-center justify-between text-left font-serif text-3xl text-white"
                >
                  <span className={isMediaActive ? "text-[#FFBC7D]" : ""}>
                    Media
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 text-[#D8CEE6] transition-transform duration-200 ${
                      mobileAccordion === "media" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {mobileAccordion === "media" && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 flex flex-col gap-2 pl-2">
                        {MEDIA_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`py-1.5 text-base ${
                              pathname === item.href
                                ? "text-[#FFBC7D] font-medium"
                                : "text-[#D8CEE6] hover:text-white"
                            }`}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.24, ease: EASE_EXPO }}
                className="py-4"
              >
                <Link
                  href="/work-with-me"
                  className={`block font-serif text-3xl ${
                    pathname === "/work-with-me"
                      ? "text-[#FFBC7D]"
                      : "text-white"
                  }`}
                >
                  Work With Me
                </Link>
              </motion.div>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 12 }
                }
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.28, ease: EASE_EXPO }}
                className="pt-8"
              >
                <Link
                  href="/contact"
                  className="inline-flex w-full items-center justify-between rounded-full bg-white py-2.5 pl-6 pr-2.5 text-base font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
                >
                  <span>Contact Dr. Patrick Scott</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#18052B] text-[#FFBC7D]">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
