"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { EASE_EXPO } from "@/components/MotionPrimitives";

const PROGRAM_OPTIONS = [
  "Huna (Levels 1–3)",
  "STFU! & Realm Travels",
  "Ho'o Ku'u Live Release",
  "Chakra Clearing Meditation",
  "Integral Life Master Class",
  "1-on-1 Coaching & Breakthrough",
  "Executive Coaching",
  "Live Event / Retreat",
] as const;

const INPUT_CLASS =
  "w-full rounded-xl border border-white/15 bg-[#18052B] px-4 py-3.5 text-sm text-white placeholder:text-[#B5A6CA]/60 outline-none transition-all duration-300 hover:border-white/25 focus:border-[#FFBC7D] focus:bg-[#1E0836] focus:shadow-[0_0_0_3px_rgba(255,188,125,0.18)]";

export function TestimonialSubmissionForm() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [program, setProgram] = useState<string>(PROGRAM_OPTIONS[0]);
  const [story, setStory] = useState("");
  const [permission, setPermission] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedStory = story.trim();

    if (!trimmedName) {
      setError("Please enter your name.");
      return;
    }

    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (trimmedStory.length < 20) {
      setError(
        "Please share a few sentences about your experience (at least 20 characters)."
      );
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {submitted ? (
        <motion.div
          key="testimonial-success"
          role="status"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 12, scale: 0.985 }
          }
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.36, ease: EASE_EXPO }}
          className="rounded-[24px] border border-[#FFBC7D]/45 bg-[#220C32] p-8 shadow-[0_20px_50px_-24px_rgba(255,188,125,0.2)] sm:p-10"
        >
          <div className="flex items-start gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#FFBC7D]/40 bg-[#FFBC7D]/12 text-[#FFBC7D]">
              <CheckCircle2 className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-serif text-2xl font-medium text-white sm:text-3xl">
                Mahalo, {name}.
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#D8CEE6]">
                Thank you for sharing your story from{" "}
                <span className="font-medium text-white">{program}</span>. Dr.
                Patrick Scott&apos;s team reviews every submission personally
                and will reach out before featuring your words.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setEmail("");
                  setStory("");
                  setPermission(true);
                }}
                className="mt-6 text-sm font-medium text-[#FFBC7D] underline transition-colors hover:text-white"
              >
                Submit another story
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.form
          key="testimonial-form"
          onSubmit={handleSubmit}
          noValidate
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.28, ease: EASE_EXPO }}
          className="space-y-5 rounded-[24px] border border-white/12 bg-[#220C32] p-7 sm:p-10"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="story-name"
                className="mb-2 block text-sm font-medium text-[#D8CEE6]"
              >
                Your Name
              </label>
              <input
                id="story-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="First name or full name"
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label
                htmlFor="story-email"
                className="mb-2 block text-sm font-medium text-[#D8CEE6]"
              >
                Email Address{" "}
                <span className="text-[#B5A6CA]">(optional)</span>
              </label>
              <input
                id="story-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="you@example.com"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="story-program"
              className="mb-2 block text-sm font-medium text-[#D8CEE6]"
            >
              Program Attended
            </label>
            <select
              id="story-program"
              name="program"
              value={program}
              onChange={(e) => setProgram(e.target.value)}
              className={INPUT_CLASS}
            >
              {PROGRAM_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-[#18052B]">
                  {option}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="story-body"
              className="mb-2 block text-sm font-medium text-[#D8CEE6]"
            >
              Your Story
            </label>
            <textarea
              id="story-body"
              name="story"
              rows={5}
              required
              value={story}
              onChange={(e) => {
                setStory(e.target.value);
                if (error) setError(null);
              }}
              placeholder="What shifted for you during or after working with Dr. Patrick Scott?"
              className={`${INPUT_CLASS} leading-relaxed`}
            />
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-sm text-[#D8CEE6] transition-colors hover:text-white">
            <input
              type="checkbox"
              checked={permission}
              onChange={(e) => setPermission(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-white/25 bg-[#18052B] accent-[#FFBC7D]"
            />
            <span className="leading-relaxed">
              You have my permission to share my story and first name on
              drpatrickscott.com and Integral Life Systems channels.
            </span>
          </label>

          {error && (
            <p role="alert" className="text-sm font-medium text-[#FFBC7D]">
              {error}
            </p>
          )}

          <div className="pt-2">
            <motion.button
              type="submit"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              className="group inline-flex items-center gap-2.5 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#18052B] transition-colors hover:bg-[#FFBC7D]"
            >
              <span>Submit Your Story</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </motion.button>
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
