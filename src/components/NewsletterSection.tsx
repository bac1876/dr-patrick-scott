"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { RevealBlock, SplitWordReveal } from "./MotionPrimitives";
import { OrbitRings } from "./OrbitRings";
import { BrandSeal } from "@/components/BrandSeal";

export interface NewsletterSectionProps {
  /** Local or remote community photo path (falls back gracefully to geometric ILS artwork) */
  imageSrc?: string;
  /** Accessible alt text for the community photo */
  imageAlt?: string;
  /** Section heading */
  title?: string;
  /** Editorial copy describing the community newsletter & free Ho'oponopono download */
  description?: string;
  /** Optional direct URL to Dr. Patrick Scott's official Elite360 opt-in form */
  eliteFormUrl?: string;
  /** Surface variant: 'dark' (Midnight/Aubergine band) or 'light' (Alabaster band) */
  variant?: "dark" | "light";
  /** Optional section wrapper classes */
  className?: string;
}

export function NewsletterSection({
  imageSrc,
  imageAlt = "Dr. Patrick Scott and the Integral Life Systems community",
  title = "Join the Community & Receive Ho'oponopono",
  description = "Stay connected for upcoming live trainings, Hawaiian wisdom teachings, and receive Dr. Patrick Scott's complimentary guided Ho'oponopono audio download.",
  eliteFormUrl,
  variant = "dark",
  className = "",
}: NewsletterSectionProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const isDark = variant === "dark";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedFirst = firstName.trim();
    const trimmedLast = lastName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedFirst || !trimmedLast) {
      setError("Please enter both your first and last name.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <section
      className={`py-20 sm:py-28 ${
        isDark ? "bg-[#220C32] text-white" : "bg-[#E6ECF0] text-[#18052B]"
      } ${className}`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Community Portrait / Visual */}
          <RevealBlock className="lg:col-span-5">
            <div
              className={`relative aspect-[4/5] w-full overflow-hidden rounded-[24px] ${
                isDark
                  ? "border border-white/12 bg-[#18052B]"
                  : "border border-[#18052B]/10 bg-[#220C32]"
              }`}
            >
              {imageSrc && !imgFailed ? (
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full flex-col items-center justify-center p-10 text-center text-white">
                  <OrbitRings
                    size={420}
                    variant="gold"
                    opacity={0.45}
                    className="absolute inset-0 m-auto"
                  />
                  <BrandSeal
                    variant="feature"
                    draggable
                    backdrop={false}
                    glow
                    className="relative z-10"
                  />
                  <p className="relative z-10 mt-6 font-serif text-2xl italic text-[#D8CEE6]">
                    Ho&apos;oponopono
                  </p>
                  <p className="relative z-10 mt-1 text-sm text-[#B5A6CA]">
                    Complimentary Guided Audio Practice
                  </p>
                </div>
              )}
            </div>
          </RevealBlock>

          {/* Right: Editorial Copy & Form */}
          <div className="lg:col-span-7">
            <SplitWordReveal
              text={title}
              as="h2"
              className={`font-serif text-3xl font-medium tracking-[-0.015em] leading-[1.14] sm:text-5xl ${
                isDark ? "text-white" : "text-[#18052B]"
              }`}
            />

            <RevealBlock delay={0.12} className="mt-5 max-w-2xl">
              <p
                className={`text-base leading-relaxed sm:text-lg ${
                  isDark ? "text-[#D8CEE6]" : "text-[#4A3D5C]"
                }`}
              >
                {description}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.2} className="mt-9">
              {submitted ? (
                <div
                  role="status"
                  className={`rounded-2xl p-8 ${
                    isDark
                      ? "border border-[#FFBC7D]/35 bg-[#18052B]"
                      : "border border-[#18052B]/12 bg-white"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <CheckCircle2
                      className={`mt-0.5 h-6 w-6 shrink-0 ${
                        isDark ? "text-[#FFBC7D]" : "text-[#301A50]"
                      }`}
                      strokeWidth={1.75}
                    />
                    <div>
                      <h3
                        className={`font-serif text-2xl font-medium ${
                          isDark ? "text-white" : "text-[#18052B]"
                        }`}
                      >
                        Welcome, {firstName}.
                      </h3>
                      <p
                        className={`mt-2 text-sm leading-relaxed sm:text-base ${
                          isDark ? "text-[#D8CEE6]" : "text-[#4A3D5C]"
                        }`}
                      >
                        Your details ({email}) have been captured for Dr.
                        Patrick Scott&apos;s community newsletter and
                        complimentary Ho&apos;oponopono audio gift.
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-4">
                        {eliteFormUrl && (
                          <a
                            href={eliteFormUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                              isDark
                                ? "bg-[#FFBC7D] text-[#18052B] hover:bg-white"
                                : "bg-[#18052B] text-white hover:bg-[#301A50]"
                            }`}
                          >
                            <span>Complete Official Download Form</span>
                            <ExternalLink className="h-4 w-4" strokeWidth={1.75} />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setFirstName("");
                            setLastName("");
                            setEmail("");
                          }}
                          className={`text-sm font-medium underline ${
                            isDark
                              ? "text-[#D8CEE6] hover:text-[#FFBC7D]"
                              : "text-[#4A3D5C] hover:text-[#18052B]"
                          }`}
                        >
                          Use a different email
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="newsletter-first-name"
                        className={`mb-2 block text-sm font-medium ${
                          isDark ? "text-[#D8CEE6]" : "text-[#18052B]"
                        }`}
                      >
                        First Name
                      </label>
                      <input
                        id="newsletter-first-name"
                        name="firstName"
                        type="text"
                        autoComplete="given-name"
                        required
                        value={firstName}
                        onChange={(e) => {
                          setFirstName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="First name"
                        className={`w-full rounded-xl border px-4 py-3.5 text-sm transition-colors outline-none ${
                          isDark
                            ? "border-white/15 bg-[#18052B] text-white placeholder:text-[#B5A6CA]/60 focus:border-[#FFBC7D]"
                            : "border-[#18052B]/15 bg-white text-[#18052B] placeholder:text-[#68587D]/70 focus:border-[#301A50]"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="newsletter-last-name"
                        className={`mb-2 block text-sm font-medium ${
                          isDark ? "text-[#D8CEE6]" : "text-[#18052B]"
                        }`}
                      >
                        Last Name
                      </label>
                      <input
                        id="newsletter-last-name"
                        name="lastName"
                        type="text"
                        autoComplete="family-name"
                        required
                        value={lastName}
                        onChange={(e) => {
                          setLastName(e.target.value);
                          if (error) setError(null);
                        }}
                        placeholder="Last name"
                        className={`w-full rounded-xl border px-4 py-3.5 text-sm transition-colors outline-none ${
                          isDark
                            ? "border-white/15 bg-[#18052B] text-white placeholder:text-[#B5A6CA]/60 focus:border-[#FFBC7D]"
                            : "border-[#18052B]/15 bg-white text-[#18052B] placeholder:text-[#68587D]/70 focus:border-[#301A50]"
                        }`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className={`mb-2 block text-sm font-medium ${
                        isDark ? "text-[#D8CEE6]" : "text-[#18052B]"
                      }`}
                    >
                      Email Address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError(null);
                      }}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border px-4 py-3.5 text-sm transition-colors outline-none ${
                        isDark
                          ? "border-white/15 bg-[#18052B] text-white placeholder:text-[#B5A6CA]/60 focus:border-[#FFBC7D]"
                          : "border-[#18052B]/15 bg-white text-[#18052B] placeholder:text-[#68587D]/70 focus:border-[#301A50]"
                      }`}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className={`text-sm font-medium ${
                        isDark ? "text-[#FFBC7D]" : "text-[#7A1C3E]"
                      }`}
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <button
                      type="submit"
                      className={`group inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors ${
                        isDark
                          ? "bg-white text-[#18052B] hover:bg-[#FFBC7D]"
                          : "bg-[#18052B] text-white hover:bg-[#301A50]"
                      }`}
                    >
                      <span>Receive Free Ho&apos;oponopono Download</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                        strokeWidth={1.75}
                      />
                    </button>

                    {eliteFormUrl && (
                      <a
                        href={eliteFormUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 text-sm font-medium underline transition-colors ${
                          isDark
                            ? "text-[#D8CEE6] hover:text-[#FFBC7D]"
                            : "text-[#4A3D5C] hover:text-[#18052B]"
                        }`}
                      >
                        <span>Open Official Elite360 Form</span>
                        <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </form>
              )}
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
