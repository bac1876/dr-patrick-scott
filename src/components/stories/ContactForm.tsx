"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { EASE_EXPO } from "@/components/MotionPrimitives";

const INTEREST_AREAS = [
  "1-on-1 Coaching",
  "Executive Coaching",
  "Huna",
  "STFU!",
  "Ho'o Ku'u",
  "Live Events",
  "General Inquiry",
] as const;

type InterestArea = (typeof INTEREST_AREAS)[number];

const LIGHT_INPUT_CLASS =
  "w-full rounded-xl border border-[#18052B]/15 bg-[#F8F7FA] px-4 py-3.5 text-sm text-[#18052B] placeholder:text-[#68587D]/70 outline-none transition-all duration-300 hover:border-[#301A50]/35 focus:border-[#FFBC7D] focus:bg-white focus:shadow-[0_0_0_3px_rgba(255,188,125,0.3)]";

export function ContactForm() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState<InterestArea>("1-on-1 Coaching");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedMessage.length < 10) {
      setError("Please include a short message so our team can best assist you.");
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const mailtoSubject = encodeURIComponent(
    `Inquiry: ${interest} — ${name}`
  );
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}${phone ? `\nPhone: ${phone}` : ""}\nArea of Interest: ${interest}\n\n${message}`
  );

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submitted ? (
        <motion.div
          key="contact-confirmation"
          role="status"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, scale: 0.985 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.36, ease: EASE_EXPO }}
          className="border-t border-[#FFBC7D]/60 pt-7"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFBC7D]/65 bg-[#18052B] text-[#FFBC7D]">
              <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-serif text-3xl font-medium text-[#18052B]">
                Thank you, {name}.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#4A3D5C]">
                Your inquiry regarding{" "}
                <span className="font-semibold text-[#18052B]">{interest}</span>{" "}
                has been received. Michelle and Dr. Patrick Scott&apos;s team
                will respond to{" "}
                <span className="font-medium text-[#18052B]">{email}</span>{" "}
                shortly.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href={`mailto:${SITE_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#18052B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#301A50]"
                >
                  <Mail className="h-4 w-4 text-[#FFBC7D]" strokeWidth={1.75} />
                  <span>Also Send via Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="text-sm font-medium text-[#4A3D5C] underline transition-colors hover:text-[#18052B]"
                >
                  Send another message
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="contact-form"
          onSubmit={handleSubmit}
          noValidate
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_EXPO }}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-[#18052B]"
              >
                Full Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Your full name"
                className={LIGHT_INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-[#18052B]"
              >
                Email Address
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                className={LIGHT_INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-phone"
              className="mb-2 block text-sm font-medium text-[#18052B]"
            >
              Phone Number{" "}
              <span className="font-normal text-[#68587D]">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(702) 555-0199"
              className={`tabular-nums ${LIGHT_INPUT_CLASS}`}
            />
          </div>

          <fieldset>
            <legend className="mb-3 block text-sm font-medium text-[#18052B]">
              Area of Interest
            </legend>
            <div className="flex flex-wrap gap-2.5">
              {INTEREST_AREAS.map((area) => {
                const active = interest === area;
                return (
                  <motion.button
                    key={area}
                    type="button"
                    aria-pressed={active}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
                    onClick={() => setInterest(area)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium transition-colors focus-visible:outline-none sm:text-sm ${
                      active
                        ? "text-white"
                        : "border border-[#18052B]/15 bg-[#F8F7FA] text-[#4A3D5C] hover:border-[#FFBC7D] hover:bg-white hover:text-[#18052B]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-interest-pill"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0.15 }
                            : { type: "spring", stiffness: 380, damping: 30 }
                        }
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-full border border-[#FFBC7D] bg-[#18052B] shadow-[0_8px_22px_-10px_rgba(24,5,43,0.6),0_0_0_2px_rgba(255,188,125,0.22)]"
                      />
                    )}
                    <span
                      aria-hidden="true"
                      className={`relative z-10 h-1.5 w-1.5 rounded-full transition-colors ${
                        active ? "bg-[#FFBC7D]" : "bg-[#68587D]/35"
                      }`}
                    />
                    <span className="relative z-10">{area}</span>
                  </motion.button>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-medium text-[#18052B]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Tell us how we can support you on your journey..."
              className={`${LIGHT_INPUT_CLASS} leading-relaxed`}
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-[#7A1C3E]">
              {error}
            </p>
          )}

          <div className="pt-1">
            <motion.button
              type="submit"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#18052B] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#301A50] hover:shadow-[0_12px_28px_-12px_rgba(24,5,43,0.6)]"
            >
              <span>Send Message</span>
              <ArrowRight
                className="h-4 w-4 text-[#FFBC7D] transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </motion.button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
