import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import CircularText from "@/components/reactbits/CircularText";
import Magnet from "@/components/reactbits/Magnet";

export interface FooterSocialLinks {
  facebook?: string;
  instagram?: string;
  youtube?: string;
}

export interface FooterProps {
  /** Optional override for official social media profile URLs */
  socials?: FooterSocialLinks;
}

const DEFAULT_SOCIALS: Required<FooterSocialLinks> = {
  facebook: "https://www.facebook.com/drpatrickscott",
  instagram: "https://www.instagram.com/drpatrickscott",
  youtube: "https://www.youtube.com/@drpatrickscott",
};

const PROGRAM_LINKS = [
  { label: "Online Programs", href: "/online-programs" },
  { label: "Chakra Clearing Meditation", href: "/chakra-clearing-meditation" },
  { label: "Ho'o Ku'u", href: "/hoo-kuu" },
  { label: "Huna", href: "/huna" },
  { label: "STFU!", href: "/stfu" },
  { label: "Integral Life Master Class", href: "/integral-life-master-class" },
];

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Live Events", href: "/live-events" },
  { label: "Work With Me", href: "/work-with-me" },
  { label: "Media & Photo Archive", href: "/media" },
  { label: "Testimonials", href: "/testimonials" },
];

export function Footer({ socials }: FooterProps = {}) {
  const resolvedSocials = {
    ...DEFAULT_SOCIALS,
    ...socials,
  };

  return (
    <footer className="border-t border-white/10 bg-[#18052B] text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
          {/* Brand & Bio Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-5">
              <CircularText
                text="INTEGRAL LIFE SYSTEMS · ANCIENT HAWAIIAN HUNA · "
                spinDuration={28}
                onHover="slowDown"
                size={124}
                fontSize={7.8}
                fontWeight={600}
                color="#FFBC7D"
                ring
                ringColor="rgba(255, 188, 125, 0.28)"
                draggable
                className="mx-0 shrink-0"
              >
                <Link
                  href="/"
                  aria-label="Dr. Patrick Scott — Integral Life Systems Home"
                  className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border border-[#FFBC7D]/40 bg-[#220C32] p-1 transition-transform duration-300 hover:scale-105"
                >
                  <img
                    src="/assets/brand/ILS-FINAL-LOGO-CIRCLE.png"
                    alt="Integral Life Systems emblem"
                    className="h-full w-full object-contain"
                  />
                </Link>
              </CircularText>

              <Link href="/" className="group block">
                <span className="block font-display text-base tracking-[0.05em] text-white transition-colors group-hover:text-[#FFBC7D]">
                  Dr. Patrick Scott
                </span>
                <span className="mt-0.5 block text-xs tracking-[0.04em] text-[#B5A6CA]">
                  Integral Life Systems
                </span>
              </Link>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#D8CEE6]">
              PhD, LCSW, and Kumu bridging ancient Hawaiian wisdom, clinical
              mastery, and transformational leadership to help individuals live
              with clarity, integrity, and purpose.
            </p>

            {/* Social Media Links */}
            <div className="mt-7 flex items-center gap-3">
              <a
                href={resolvedSocials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Patrick Scott on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>

              <a
                href={resolvedSocials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Patrick Scott on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href={resolvedSocials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dr. Patrick Scott on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#D8CEE6] transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 1: Programs */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xl font-medium text-white">
              Programs
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#D8CEE6]">
              {PROGRAM_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#FFBC7D]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-xl font-medium text-white">
              Explore
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-[#D8CEE6]">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#FFBC7D]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-xl font-medium text-white">
              Connect
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-[#D8CEE6]">
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#FFBC7D]"
                  strokeWidth={1.6}
                />
                <span>
                  2881 S. Valley View Blvd
                  <br />
                  Las Vegas, NV 89102
                </span>
              </li>

              <li>
                <a
                  href="tel:+17027927080"
                  className="inline-flex items-center gap-3 tabular-nums transition-colors hover:text-[#FFBC7D]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                    strokeWidth={1.6}
                  />
                  <span>702-792-7080</span>
                </a>
              </li>

              <li>
                <a
                  href="mailto:info@drpatrickscott.com"
                  className="inline-flex items-center gap-3 transition-colors hover:text-[#FFBC7D]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[#FFBC7D]"
                    strokeWidth={1.6}
                  />
                  <span>info@drpatrickscott.com</span>
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <Magnet padding={36} magnetStrength={4.5} maxOffset={7}>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/15 px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#FFBC7D] hover:text-[#FFBC7D]"
                >
                  Send an Inquiry
                </Link>
              </Magnet>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-xs text-[#B5A6CA] sm:flex-row sm:text-sm">
          <p className="tabular-nums">
            © 2026 Dr. Patrick Scott · Integral Life Systems
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#FFBC7D]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#FFBC7D]"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
